# Publishing Articles with MDX

Aurevellea articles are stored as MDX files in `src/content/posts/`. The site reads these files directly; no CMS or content database is required.

## Create an article


1. Add a file named after the article slug, for example `src/content/posts/my-new-article.mdx`.
2. Add frontmatter with the article metadata. See an existing post in `src/content/posts/` for a complete example.
3. Write the article body using Markdown and the MDX components described below.
4. Preview it locally, then commit and push the file to the production branch to deploy it.

1. Create a Sanity project and a `production` dataset.
2. Copy `.env.example` to `.env.local` and set the Studio (`SANITY_STUDIO_*`) and website (`NEXT_PUBLIC_SANITY_*`) project ID and dataset variables to the same project values.
3. Use Node.js 22.22.2 or 24.15.0 (or later patch releases in those LTS lines), matching the Sanity dependency requirements.
4. Run `npm run sanity:dev` and open the Studio at `http://localhost:3333`.
5. Add the deployed site URL to the Sanity project's CORS origins.

All `.md` and `.mdx` files in `src/content/posts/` are included in the site. Do not keep unpublished drafts in this folder.

## Images

Put image files under `public/images/articles/`. Set `featuredImage` to a path beginning with `/`, such as `/images/articles/my-new-article/cover.jpg`, and provide descriptive `imageAlt` text.

For images within the article body, use the `EditorialImage` component. It accepts `src`, `alt`, and an optional `caption`:

```mdx
<EditorialImage
  src="/images/articles/my-new-article/detail.jpg"
  alt="Close-up of the detail being described"
  caption="An optional image caption."
/>
```

You can add multiple image components between article paragraphs and headings.

## Product and affiliate content

Use `EditorialProductGrid` with `AffiliateProductCard` components for product recommendations. Cards support `name`, `description`, `image`, `imageAlt`, `affiliateUrl`, and other optional fields. `ProductComparisonTable` is also available for comparisons.

Affiliate links in product cards remain disabled unless `NEXT_PUBLIC_AFFILIATE_ENABLED=true` is configured. Only enable links once the affiliate program has approved the site and the article includes `hasAffiliateDisclosure: true` in its frontmatter. Use current links issued by the affiliate program; do not invent tracking IDs.

## Preview and deploy

Run `npm run dev`, then open `http://localhost:3000/blog/<slug>` to preview the article locally. Check the image paths, links, metadata, and mobile layout before publishing.

Before the first MDX-only deployment, remove any `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` variables from the production host. After review, commit and push the MDX file and any image assets. The production host builds the article from the repository; editing an article requires a new deployment.
