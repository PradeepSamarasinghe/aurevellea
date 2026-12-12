import { revalidatePath, revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { SANITY_ARTICLES_CACHE_TAG } from "@/lib/sanity";

interface SanityWebhookPayload {
  _type?: string;
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json(
      { error: "Sanity revalidation is not configured." },
      { status: 500 }
    );
  }

  const { isValidSignature, body } = await parseBody<SanityWebhookPayload>(
    request,
    secret,
    true
  );

  if (isValidSignature !== true) {
    return Response.json(
      { error: "Invalid webhook signature." },
      { status: 401 }
    );
  }
  if (body?._type !== "article") {
    return Response.json(
      { error: "Unexpected Sanity document type." },
      { status: 400 }
    );
  }

  revalidateTag(SANITY_ARTICLES_CACHE_TAG, { expire: 0 });
  revalidatePath("/sitemap.xml");

  return Response.json({ revalidated: true });
}
