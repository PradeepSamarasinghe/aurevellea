"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

interface ShareButtonsProps {
  url: string;
  title: string;
  imageUrl: string;
  description: string;
}

export function ShareButtons({
  url,
  title,
  imageUrl,
  description,
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const pinterestHref = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(
    url
  )}&media=${encodeURIComponent(imageUrl)}&description=${encodeURIComponent(
    `${title} — ${description}`
  )}`;

  const xShareHref = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
    url
  )}&text=${encodeURIComponent(title)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center justify-start gap-3">
      {/* Pinterest Save */}
      <a
        href={pinterestHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Save to Pinterest"
        title="Pinterest"
        className="group relative inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#E60023] bg-[#E60023] text-white transition-all duration-200 hover:scale-105 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023] focus-visible:ring-offset-2"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current"
          aria-hidden="true"
        >
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
        </svg>
        <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-dark-ink px-2 py-0.5 text-[10px] font-medium tracking-wide text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          Pinterest
        </span>
      </a>

      {/* X Share */}
      <a
        href={xShareHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
        title="Share on X"
        className="group relative inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-black bg-black text-white transition-all duration-200 hover:scale-105 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
        <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-dark-ink px-2 py-0.5 text-[10px] font-medium tracking-wide text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          Share on X
        </span>
      </a>

      {/* Copy Link */}
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy link"
        title="Copy link"
        className="group relative inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-dark-ink transition-all duration-200 hover:scale-105 hover:border-warm-brown hover:bg-neutral-200 hover:text-warm-brown hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown focus-visible:ring-offset-2"
      >
        {copied ? (
          <Check className="h-4 w-4 text-warm-brown" aria-hidden="true" />
        ) : (
          <Link2 className="h-4 w-4" aria-hidden="true" />
        )}
        <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-dark-ink px-2 py-0.5 text-[10px] font-medium tracking-wide text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          Copy link
        </span>
      </button>

      {copied ? (
        <span
          role="status"
          aria-live="polite"
          className="text-xs font-medium text-warm-brown"
        >
          Copied!
        </span>
      ) : null}
    </div>
  );
}
