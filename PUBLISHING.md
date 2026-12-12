# Publishing New Articles on Aurevellea

Aurevellea uses **Sanity** as its editorial CMS. Published articles are fetched from the configured Sanity dataset, rendered at `/blog/<slug>`, included in search and `sitemap.xml`, and refreshed by a signed Sanity webhook. Draft documents remain private to the Studio and are never shown on the public site.

## 1. Configure Sanity

1. Create a Sanity project and a `production` dataset.
2. Copy `.env.example` to `.env.local` and set the Studio (`SANITY_STUDIO_*`) and website (`NEXT_PUBLIC_SANITY_*`) project ID and dataset variables to the same project values.
3. Use Node.js 22.22.2 or 24.15.0 (or later patch releases in those LTS lines), matching the Sanity dependency requirements.
4. Run `npm run sanity:dev` and open the Studio at `http://localhost:3333`.
5. Add the deployed site URL to the Sanity project's CORS origins.

The Studio is deployed separately from the Next.js site. Run `npm run sanity:deploy` to publish it to Sanity's hosted Studio. Use the same Sanity project and dataset values for both the site and Studio.

## 2. Migrate the Existing Articles

Create a Sanity API token with permission to create documents and upload assets. Add it as `SANITY_API_WRITE_TOKEN` in `.env.local`; never use a `NEXT_PUBLIC_` prefix for this token.

First validate the import without writing anything:

```sh
npm run sanity:migrate:check
```

Then import the eight existing articles and their featured images:

```sh
npm run sanity:migrate
```

Migration is idempotent and creates every article with **Website visibility: Draft**. Existing review notes are copied into a private editorial field, not displayed to readers. Product card placeholders and comparison tables are converted to readable text; inspect the imported body and replace placeholders with approved editorial content and images before publishing. The migration deliberately stops if a document contains unsupported MDX rather than silently dropping it.

## 3. Review and Publish

In Sanity Studio:

1. Open an imported article and review its text, featured image, alternative text, category, dates, and SEO fields.
2. Replace any editorial placeholders and confirm you have rights to all images and claims.
3. Clear or update the private editorial review note.
4. Change **Website visibility** to **Published** and publish the Sanity document.

The public website queries only published articles whose publication date is not in the future. Do not mark an article published until it is approved.

## 4. Configure Production Revalidation

Generate a long random secret and set it as `SANITY_REVALIDATE_SECRET` in the production host's environment. In Sanity's project dashboard, create a webhook with:

- URL: `https://YOUR_DOMAIN/api/sanity/revalidate`
- Dataset: `production`
- Trigger on create, update, and delete
- Filter: `_type == "article"`
- Projection: `{_type}`
- HTTP method: `POST`
- Secret: the same `SANITY_REVALIDATE_SECRET`

Deploy the site after setting its public Sanity project ID and dataset. The webhook invalidates cached article data and the sitemap after a Sanity change. Without the webhook, cached content can remain stale for up to the configured cache lifetime.

## 5. Write Future Articles

Create and edit articles in the Sanity Studio. Use the **Article body** rich-text editor for headings, paragraphs, lists, quotes, and links. To place several images throughout an article, insert an image block where it belongs, upload the image, add descriptive alt text and an optional caption, then continue with the related paragraphs and headings. This creates a flowing, illustrated article like the supplied design reference; the featured image remains the main article image. Add an excerpt, category, slug, publication date, and SEO fields. Save as a draft while reviewing; switch **Website visibility** to **Published** only when ready.

No code change or site rebuild is required for each article after Sanity and the production webhook are configured.

The original files in `src/content/posts/` are retained as a fallback and migration source. Once Sanity is configured in the app environment, Sanity becomes the article source.
