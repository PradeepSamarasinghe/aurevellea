"use client";

import { useState, type FormEvent } from "react";

const MAX_COMMENT_LENGTH = 3000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HTML_OR_SCRIPT_REGEX = /<[^>]*>|javascript:/i;
const LINK_REGEX = /(https?:\/\/|www\.)/i;

interface LeaveAReplyProps {
  articleSlug: string;
}

export function LeaveAReply({ articleSlug }: LeaveAReplyProps) {
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const trimmedComment = comment.trim();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedComment) {
      setErrorMessage("Please enter your comment.");
      return;
    }
    if (trimmedComment.length > MAX_COMMENT_LENGTH) {
      setErrorMessage(
        `Comment must be ${MAX_COMMENT_LENGTH} characters or fewer.`
      );
      return;
    }
    if (
      HTML_OR_SCRIPT_REGEX.test(trimmedComment) ||
      HTML_OR_SCRIPT_REGEX.test(trimmedName)
    ) {
      setErrorMessage(
        "HTML and script tags are not allowed. Please use plain text only."
      );
      return;
    }
    if (LINK_REGEX.test(trimmedComment)) {
      setErrorMessage(
        "Links are not allowed in comments. Please use plain text only."
      );
      return;
    }
    if (!trimmedName) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: articleSlug,
          comment: trimmedComment,
          name: trimmedName,
          email: trimmedEmail,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            "Unable to submit your comment right now. Please try again."
        );
        return;
      }

      setSuccessMessage(
        data.message ||
          "Thank you! Your comment has been submitted and is awaiting moderation."
      );
      setComment("");
      setName("");
      setEmail("");
      setWebsite("");
    } catch {
      setErrorMessage(
        "Network error while submitting your comment. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="leave-a-reply-heading"
      className="mx-auto mt-12 max-w-3xl px-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-[20px] border border-neutral-200 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-10">
        <h2
          id="leave-a-reply-heading"
          className="font-serif text-2xl font-normal tracking-tight text-dark-ink sm:text-3xl"
        >
          Leave a Reply
        </h2>
        <p className="mt-2 text-sm text-dark-ink/70">
          Your email address will not be published. Required fields are marked{" "}
          <span className="text-[#641637]">*</span>
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {/* Honeypot field for spam protection */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="comment-website">Website</label>
            <input
              id="comment-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          {/* Comment */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="comment-text"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-dark-ink"
              >
                COMMENT <span className="text-[#641637]">*</span>
              </label>
              <span className="text-xs tabular-nums text-dark-ink/60">
                {comment.length} / {MAX_COMMENT_LENGTH}
              </span>
            </div>
            <textarea
              id="comment-text"
              name="comment"
              required
              rows={6}
              maxLength={MAX_COMMENT_LENGTH}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your thoughts..."
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-[#FAFAF8] px-4 py-3 text-sm text-dark-ink placeholder:text-dark-ink/40 transition-colors focus:border-[#641637] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#641637]/15"
            />
            <p className="mt-1.5 text-xs text-dark-ink/60">
              Plain text only. Links and HTML are not allowed.
            </p>
          </div>

          {/* Name & Email */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="comment-name"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-dark-ink"
              >
                NAME <span className="text-[#641637]">*</span>
              </label>
              <input
                id="comment-name"
                name="name"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-[#FAFAF8] px-4 py-3 text-sm text-dark-ink placeholder:text-dark-ink/40 transition-colors focus:border-[#641637] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#641637]/15"
              />
            </div>

            <div>
              <label
                htmlFor="comment-email"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-dark-ink"
              >
                EMAIL <span className="text-[#641637]">*</span>
              </label>
              <input
                id="comment-email"
                name="email"
                type="email"
                required
                maxLength={160}
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-[#FAFAF8] px-4 py-3 text-sm text-dark-ink placeholder:text-dark-ink/40 transition-colors focus:border-[#641637] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#641637]/15"
              />
            </div>
          </div>

          {errorMessage ? (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {errorMessage}
            </div>
          ) : null}

          {successMessage ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
            >
              {successMessage}
            </div>
          ) : null}

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#641637] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all duration-200 hover:bg-[#4e102a] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#641637] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {submitting ? "POSTING..." : "POST COMMENT"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
