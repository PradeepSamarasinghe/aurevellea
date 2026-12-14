import Image from "next/image";
import { Check, ChevronDown, ShoppingCart } from "lucide-react";

export type ProductIconType =
  | "chrome"
  | "applicator"
  | "stickers"
  | "polish"
  | "charms"
  | "brush"
  | "guides"
  | "pressons"
  | "tools"
  | "topcoat";

export interface ProductGuideCardProps {
  title: string;
  categoryLabel?: string;
  description: string;
  considerations?: [string, string] | string[];
  iconType?: ProductIconType;
  image?: string;
  imageAlt?: string;
  affiliateUrl?: string;
}

function PlaceholderIllustration({
  iconType = "polish",
}: {
  iconType?: ProductIconType;
}) {
  switch (iconType) {
    case "chrome":
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
          <ellipse cx="60" cy="96" rx="34" ry="6" fill="#e6d4da" />
          <rect x="24" y="32" width="72" height="14" rx="5" fill="#5e5760" />
          <rect x="27" y="44" width="66" height="44" rx="10" fill="#a8a1aa" />
          <rect x="33" y="53" width="54" height="26" rx="5" fill="#f7f4f5" />
          <text x="60" y="65" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#4d3d44">
            CHROME
          </text>
          <text x="60" y="74" textAnchor="middle" fontSize="6" fill="#7a6870">
            POWDER
          </text>
        </svg>
      );
    case "brush":
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
          <g transform="rotate(16 60 60)">
            <rect x="26" y="42" width="10" height="56" rx="5" fill="#d8b4bf" />
            <rect x="28" y="30" width="6" height="13" rx="1.5" fill="#a89ea4" />
            <path d="M29 30 L31 14 L33 30 Z" fill="#4f3b42" />
            <rect x="52" y="34" width="10" height="62" rx="5" fill="#e2c2cc" />
            <rect x="54" y="22" width="6" height="13" rx="1.5" fill="#a89ea4" />
            <path d="M55 22 L57 7 L59 22 Z" fill="#4f3b42" />
            <rect x="78" y="44" width="10" height="54" rx="5" fill="#cfa4b1" />
            <rect x="80" y="32" width="6" height="13" rx="1.5" fill="#a89ea4" />
            <path d="M81 32 L83 18 L85 32 Z" fill="#4f3b42" />
          </g>
        </svg>
      );
    case "applicator":
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
          <g transform="rotate(24 60 60)">
            <rect x="44" y="34" width="8" height="62" rx="4" fill="#d8b4bf" />
            <ellipse cx="48" cy="27" rx="7" ry="10" fill="#6d5d64" />
            <rect x="68" y="38" width="8" height="58" rx="4" fill="#e2c2cc" />
            <ellipse cx="72" cy="31" rx="7" ry="10" fill="#8b7a82" />
          </g>
        </svg>
      );
    case "stickers":
    case "guides":
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
          <rect x="28" y="22" width="64" height="76" rx="8" fill="#ffffff" stroke="#dfd0d5" strokeWidth="2" />
          <path d="M46 40 L48.5 45 L54 45.8 L50 49.6 L51 55 L46 52.3 L41 55 L42 49.6 L38 45.8 L43.5 45 Z" fill="#b6939e" />
          <path d="M72 44 L73.8 47.8 L78 48.4 L75 51.3 L75.7 55.5 L72 53.5 L68.3 55.5 L69 51.3 L66 48.4 L70.2 47.8 Z" fill="#8c6c76" />
          <path d="M50 68 C55 62, 65 62, 70 68" fill="none" stroke="#b6939e" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M45 82 L60 74 L75 82" fill="none" stroke="#8c6c76" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "charms":
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
          <rect x="24" y="28" width="72" height="64" rx="10" fill="#ffffff" stroke="#dfd0d5" strokeWidth="2" />
          <circle cx="44" cy="48" r="8" fill="#d9c3b0" />
          <circle cx="74" cy="48" r="7" fill="#c9a992" />
          <polygon points="44,66 51,76 44,84 37,76" fill="#e5d0be" />
          <circle cx="74" cy="75" r="5" fill="#b89882" />
        </svg>
      );
    case "pressons":
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
          <rect x="26" y="42" width="14" height="36" rx="7" fill="#f5e6e8" stroke="#d5bec5" strokeWidth="1.5" />
          <rect x="44" y="34" width="15" height="44" rx="7.5" fill="#efd8dd" stroke="#d5bec5" strokeWidth="1.5" />
          <rect x="63" y="34" width="15" height="44" rx="7.5" fill="#f5e6e8" stroke="#d5bec5" strokeWidth="1.5" />
          <rect x="82" y="44" width="13" height="34" rx="6.5" fill="#e8cfd6" stroke="#d5bec5" strokeWidth="1.5" />
        </svg>
      );
    case "tools":
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
          <g transform="rotate(20 60 60)">
            <rect x="36" y="22" width="12" height="76" rx="6" fill="#d9c7ce" />
            <rect x="64" y="28" width="6" height="68" rx="3" fill="#a89ea4" />
            <ellipse cx="67" cy="26" rx="6" ry="3.5" fill="#7d6e75" />
          </g>
        </svg>
      );
    case "topcoat":
    case "polish":
    default:
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
          <ellipse cx="60" cy="98" rx="26" ry="5" fill="#e6d4da" />
          <rect x="50" y="22" width="20" height="24" rx="3" fill="#4f3b42" />
          <rect x="37" y="46" width="46" height="46" rx="8" fill="#d9bec7" />
          <rect x="44" y="55" width="32" height="26" rx="4" fill="#ffffff" />
          <circle cx="54" cy="64" r="2" fill="#b3929c" />
          <circle cx="65" cy="70" r="1.5" fill="#b3929c" />
          <circle cx="60" cy="62" r="1.5" fill="#8f6c77" />
        </svg>
      );
  }
}

export function ProductGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="not-prose my-6 grid grid-cols-1 gap-4 md:grid-cols-2">
      {children}
    </div>
  );
}

export function ProductGuideCard({
  title,
  categoryLabel = "Nail art guide",
  description,
  considerations = [],
  iconType = "polish",
  image,
  imageAlt,
  affiliateUrl,
}: ProductGuideCardProps) {
  return (
    <article className="not-prose flex h-full flex-col gap-3 rounded-xl border border-[#eadde1] bg-white p-3">
      <div className="flex items-center gap-3">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f8e9ed]">
          {image ? (
            <Image
              src={image}
              alt={imageAlt || title}
              fill
              sizes="80px"
              className="object-cover"
            />
          ) : (
            <div className="scale-75">
              <PlaceholderIllustration iconType={iconType} />
            </div>
          )}
        </div>

        <div className="min-w-0">
          <p className="text-[11px] font-medium text-[#7b4a5b]">
            {categoryLabel}
          </p>
          <h4 className="mt-0.5 font-serif text-base font-semibold leading-snug text-[#3b1523]">
            {title}
          </h4>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-[#4f3b42]">{description}</p>

      {considerations.length > 0 ? (
        <details className="group border-t border-[#eadde1] pt-2">
          <summary className="flex min-h-9 cursor-pointer list-none items-center gap-2 text-sm font-medium text-[#641637] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#641637] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
            <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex-1">What to check before buying</span>
            <ChevronDown
              className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <ul className="mt-2 space-y-1.5 pl-1 text-xs leading-relaxed text-[#4f3b42]">
            {considerations.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#641637]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      {affiliateUrl ? (
        <a
          href={affiliateUrl}
          target="_blank"
          rel="sponsored nofollow noopener"
          className="mt-auto inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#641637] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4e102a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#641637] focus-visible:ring-offset-2"
        >
          Buy on Amazon →
        </a>
      ) : (
        <button
          type="button"
          disabled
          className="mt-auto inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center rounded-lg bg-[#641637] px-4 py-2 text-sm font-medium text-white opacity-70"
          aria-label="Buy on Amazon (affiliate link coming soon)"
        >
          Buy on Amazon →
        </button>
      )}
    </article>
  );
}
