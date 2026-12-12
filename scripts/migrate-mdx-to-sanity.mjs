import { existsSync, readdirSync, readFileSync, createReadStream } from "node:fs";
import path from "node:path";
import process from "node:process";
import matter from "gray-matter";
import { createClient } from "@sanity/client";
import { markdownToPortableText } from "@portabletext/markdown";

if (existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim();
const token = process.env.SANITY_API_WRITE_TOKEN?.trim();
const dryRun = process.argv.includes("--dry-run");

if (!projectId || !dataset) {
  throw new Error(
    "Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET in .env.local before migrating."
  );
}
if (!dryRun && !token) {
  throw new Error(
    "Set SANITY_API_WRITE_TOKEN in .env.local to a Sanity token with write access. Keep it private."
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-11",
  token,
  useCdn: false,
  perspective: "raw",
});

const postsDirectory = path.resolve("src", "content", "posts");
const publicDirectory = path.resolve("public");
const postFiles = readdirSync(postsDirectory)
  .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
  .sort();

function parseAttributes(source) {
  return Object.fromEntries(
    [...source.matchAll(/([A-Za-z][\w]*)="((?:[^"\\]|\\.)*)"/g)].map(
      ([, name, value]) => [name, value.replace(/\\"/g, '"')]
    )
  );
}

function readArrayAttribute(source, name) {
  const match = new RegExp(`${name}=\\{([\\s\\S]*?)\\}`).exec(source);
  if (!match) {
    throw new Error(`Missing ${name} array in ProductComparisonTable.`);
  }
  const value = JSON.parse(match[1]);
  if (!Array.isArray(value)) {
    throw new Error(`${name} must be an array in ProductComparisonTable.`);
  }
  return value;
}

function mdxBodyToMarkdown(source, fileName) {
  let markdown = source.replace(
    /<EditorialProductGrid>\s*([\s\S]*?)<\/EditorialProductGrid>/g,
    "$1"
  );

  markdown = markdown.replace(
    /<AffiliateProductCard\b([\s\S]*?)\/>/g,
    (_match, attributeSource) => {
      const attributes = parseAttributes(attributeSource);
      if (!attributes.name || !attributes.description) {
        throw new Error(`Incomplete AffiliateProductCard in ${fileName}.`);
      }

      const label = attributes.categoryLabel
        ? `${attributes.categoryLabel}: `
        : "";
      const notes = attributes.notes ? ` (${attributes.notes})` : "";
      return `\n- **${label}${attributes.name}:** ${attributes.description}${notes}\n`;
    }
  );

  markdown = markdown.replace(
    /<ProductComparisonTable\b([\s\S]*?)\/>/g,
    (_match, attributeSource) => {
      const attributes = parseAttributes(attributeSource);
      const headers = readArrayAttribute(attributeSource, "headers");
      const rows = readArrayAttribute(attributeSource, "rows");

      if (
        headers.length === 0 ||
        rows.some(
          (row) =>
            !Array.isArray(row) ||
            row.length !== headers.length ||
            row.some((cell) => typeof cell !== "string")
        )
      ) {
        throw new Error(`Invalid ProductComparisonTable in ${fileName}.`);
      }

      const title = attributes.caption ? `**${attributes.caption}**\n\n` : "";
      const entries = rows.map((row) =>
        row.map((cell, index) => `**${headers[index]}:** ${cell}`).join("; ")
      );
      return `\n${title}${entries.map((entry) => `- ${entry}`).join("\n")}\n`;
    }
  );

  if (/<\/?[A-Z][A-Za-z0-9]*/.test(markdown) || /\{[\s\S]*?\}/.test(markdown)) {
    throw new Error(
      `Unsupported MDX syntax in ${fileName}; migrate it manually rather than dropping content.`
    );
  }

  return markdown;
}

function imagePathFor(frontmatter, fileName) {
  const image = frontmatter.featuredImage;
  if (typeof image !== "string" || !image.startsWith("/")) {
    throw new Error(`Expected a local featuredImage path in ${fileName}.`);
  }
  const imagePath = path.resolve(publicDirectory, image.slice(1));
  if (!imagePath.startsWith(`${publicDirectory}${path.sep}`)) {
    throw new Error(`Image path escapes public/ in ${fileName}.`);
  }
  if (!existsSync(imagePath)) {
    throw new Error(`Featured image not found for ${fileName}: ${imagePath}`);
  }
  return imagePath;
}

const articles = postFiles.map((fileName) => {
  const filePath = path.join(postsDirectory, fileName);
  const { data, content } = matter(readFileSync(filePath, "utf8"));
  const slug = data.slug || fileName.replace(/\.mdx?$/, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid article slug in ${fileName}: ${slug}`);
  }

  const body = markdownToPortableText(mdxBodyToMarkdown(content, fileName), {
    onDegradation(degradations) {
      throw new Error(
        `Portable Text conversion would lose content in ${fileName}: ${degradations.map((item) => item.message).join("; ")}`
      );
    },
  });
  if (body.length === 0) {
    throw new Error(`Article body is empty after conversion: ${fileName}`);
  }

  return {
    fileName,
    slug,
    frontmatter: data,
    imagePath: imagePathFor(data, fileName),
    body,
    id: `article-${slug}`,
  };
});

if (dryRun) {
  console.log(`Validated ${articles.length} articles for ${projectId}/${dataset}:`);
  for (const article of articles) {
    console.log(`- ${article.slug} (${article.body.length} Portable Text blocks)`);
  }
  process.exit(0);
}

const existingIds = new Set(
  await client.fetch('*[_id in $ids]._id', {
    ids: articles.flatMap((article) => [
      article.id,
      `drafts.${article.id}`,
    ]),
  })
);

let imported = 0;
let skipped = 0;

for (const article of articles) {
  if (
    existingIds.has(article.id) ||
    existingIds.has(`drafts.${article.id}`)
  ) {
    skipped += 1;
    console.log(`Skipped existing document: ${article.slug}`);
    continue;
  }

  const image = await client.assets.upload(
    "image",
    createReadStream(article.imagePath),
    { filename: path.basename(article.imagePath) }
  );
  const frontmatter = article.frontmatter;
  const doc = {
    _id: `drafts.${article.id}`,
    _type: "article",
    title: frontmatter.title,
    slug: { _type: "slug", current: article.slug },
    category: frontmatter.category,
    excerpt: frontmatter.excerpt,
    featuredImage: {
      _type: "image",
      asset: { _type: "reference", _ref: image._id },
      alt: frontmatter.imageAlt,
    },
    imageAspect: frontmatter.imageAspect || "portrait",
    author: frontmatter.author || "Aurevellea Editorial Desk",
    body: article.body,
    publishedAt: frontmatter.publishedAt,
    updatedAt: frontmatter.updatedAt,
    status: "draft",
    editorialReviewNote: frontmatter.draftNotice || undefined,
    tags: frontmatter.tags || [],
    featured: Boolean(frontmatter.featured),
    trending: Boolean(frontmatter.trending),
    hasAffiliateDisclosure: Boolean(frontmatter.hasAffiliateDisclosure),
    seoTitle: frontmatter.seoTitle || frontmatter.title,
    seoDescription: frontmatter.seoDescription || frontmatter.excerpt,
  };

  await client.createIfNotExists(doc);
  imported += 1;
  console.log(`Imported as draft: ${article.slug}`);
}

console.log(`Migration complete. Imported ${imported}; skipped ${skipped}.`);
