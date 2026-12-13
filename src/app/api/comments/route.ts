import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const COMMENTS_DIR = path.join(process.cwd(), "src", "content", "comments");
const MAX_COMMENT_LENGTH = 3000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HTML_OR_SCRIPT_REGEX = /<[^>]*>|javascript:/i;
const LINK_REGEX = /(https?:\/\/|www\.)/i;

interface StoredComment {
  id: string;
  slug: string;
  name: string;
  email: string;
  comment: string;
  status: "pending";
  createdAt: string;
}

function sanitizePlainText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      slug?: unknown;
      name?: unknown;
      email?: unknown;
      comment?: unknown;
      website?: unknown;
    };

    // Honeypot spam check: silently reject bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Unable to submit comment." },
        { status: 400 }
      );
    }

    const slug = typeof body.slug === "string" ? sanitizePlainText(body.slug) : "";
    const name = typeof body.name === "string" ? sanitizePlainText(body.name) : "";
    const email = typeof body.email === "string" ? sanitizePlainText(body.email) : "";
    const comment =
      typeof body.comment === "string" ? sanitizePlainText(body.comment) : "";

    if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
      return NextResponse.json(
        { error: "Invalid article reference." },
        { status: 400 }
      );
    }

    if (!comment) {
      return NextResponse.json(
        { error: "Please enter your comment." },
        { status: 400 }
      );
    }

    if (comment.length > MAX_COMMENT_LENGTH) {
      return NextResponse.json(
        { error: `Comment must be ${MAX_COMMENT_LENGTH} characters or fewer.` },
        { status: 400 }
      );
    }

    if (HTML_OR_SCRIPT_REGEX.test(comment) || HTML_OR_SCRIPT_REGEX.test(name)) {
      return NextResponse.json(
        { error: "HTML and script tags are not allowed. Please use plain text only." },
        { status: 400 }
      );
    }

    if (LINK_REGEX.test(comment)) {
      return NextResponse.json(
        { error: "Links are not allowed in comments. Please use plain text only." },
        { status: 400 }
      );
    }

    if (!name || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid name (up to 100 characters)." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!fs.existsSync(COMMENTS_DIR)) {
      fs.mkdirSync(COMMENTS_DIR, { recursive: true });
    }

    const filePath = path.join(COMMENTS_DIR, `${slug}.json`);
    let existing: StoredComment[] = [];

    if (fs.existsSync(filePath)) {
      try {
        const raw = fs.readFileSync(filePath, "utf8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed as StoredComment[];
        }
      } catch {
        existing = [];
      }
    }

    const newComment: StoredComment = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      slug,
      name,
      email,
      comment,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    existing.push(newComment);
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json(
      {
        ok: true,
        status: "pending",
        message:
          "Thank you! Your comment has been submitted and is awaiting moderation.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while submitting your comment. Please try again." },
      { status: 500 }
    );
  }
}
