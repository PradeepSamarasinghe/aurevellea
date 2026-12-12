import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import type { ArticleBodyBlock, CategorySlug } from "@/types/article";

export const SANITY_ARTICLES_CACHE_TAG = "sanity-articles";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "";

export function isSanityConfigured(): boolean {
  if (Boolean(projectId) !== Boolean(dataset)) {
    throw new Error(
      "Set both NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET to enable Sanity."
    );
  }
  return Boolean(projectId && dataset);
}

const client = createClient({
  projectId: projectId || "missing-project-id",
  dataset: dataset || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-11",
  useCdn: false,
});

export interface SanityArticleSummary {
  slug: string;
  title: string;
  category: CategorySlug;
  excerpt: string;
  featuredImage: string;
  imageAlt: string;
  imageAspect?: "portrait" | "landscape" | "square";
  author: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  featured: boolean;
  trending?: boolean;
  hasAffiliateDisclosure?: boolean;
  searchText: string;
}

export interface SanityArticle extends SanityArticleSummary {
  content: ArticleBodyBlock[];
}

const summaryFields = `
  "slug": slug.current,
  title,
  category,
  excerpt,
  "featuredImage": featuredImage.asset->url,
  "imageAlt": featuredImage.alt,
  imageAspect,
  author,
  publishedAt,
  updatedAt,
  tags,
  seoTitle,
  seoDescription,
  featured,
  trending,
  hasAffiliateDisclosure,
`;

const publishedFilter =
  '_type == "article" && status == "published" && defined(slug.current) && dateTime(publishedAt) <= dateTime(now())';

export async function fetchSanityArticleSummaries(): Promise<
  SanityArticleSummary[]
> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_ARTICLES_CACHE_TAG);
  return client.fetch<SanityArticleSummary[]>(
    `*[${publishedFilter}] | order(publishedAt desc) {
      ${summaryFields}
      "searchText": pt::text(body)
    }`
  );
}

export async function fetchSanityArticleBySlug(
  slug: string
): Promise<SanityArticle | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_ARTICLES_CACHE_TAG);
  return client.fetch<SanityArticle | null>(
    `*[${publishedFilter} && slug.current == $slug][0] {
      ${summaryFields}
      "searchText": pt::text(body),
      "content": body[]{
        ...,
        _type == "image" => {
          ...,
          "asset": asset->{
            url,
            metadata{dimensions{width, height}}
          }
        }
      }
    }`,
    { slug }
  );
}
