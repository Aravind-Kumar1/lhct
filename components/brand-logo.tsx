import Link from "next/link";
import { TRUST_INFO } from "@/lib/trust-data";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

export function BrandLogo({
  variant = "light",
  size = "md",
  showTagline = true,
}: BrandLogoProps) {
  const iconSizes = {
    sm: "h-9 w-9",
    md: "h-9 w-9 sm:h-11 sm:w-11",
    lg: "h-12 w-12 sm:h-14 sm:w-14",
  };

  const titleClasses = {
    sm: "text-base sm:text-lg",
    md: "text-base sm:text-xl",
    lg: "text-xl sm:text-2xl",
  };

  const primaryText = variant === "dark" ? "text-white" : "text-emerald-deep";
  const secondaryText =
    variant === "dark" ? "text-sage-tint/85" : "text-emerald-brand";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label={`${TRUST_INFO.name} — Home`}
    >
      <div
        className={`relative shrink-0 ${iconSizes[size]} transition-transform duration-300 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-sm"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`lh-bg-${variant}`}
              x1="12"
              y1="8"
              x2="108"
              y2="112"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#196356" />
              <stop offset="100%" stopColor="#0D3831" />
            </linearGradient>
            <linearGradient
              id={`lh-hands-${variant}`}
              x1="22"
              y1="54"
              x2="98"
              y2="102"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DCEAE3" />
            </linearGradient>
            <linearGradient
              id={`lh-heart-${variant}`}
              x1="40"
              y1="24"
              x2="80"
              y2="74"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E47259" />
              <stop offset="100%" stopColor="#C64B35" />
            </linearGradient>
          </defs>

          <circle
            cx="60"
            cy="60"
            r="56"
            fill={`url(#lh-bg-${variant})`}
            stroke={variant === "dark" ? "#7FC2B4" : "#CFE2D9"}
            strokeWidth="2.5"
          />
          <circle
            cx="60"
            cy="60"
            r="49"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1"
          />

          <path
            d="M60 14V21M42 18.5L45.5 24.5M78 18.5L74.5 24.5"
            stroke="#F6D58E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          <path
            d="M60 72C60 72 37 57.5 37 41.5C37 33.8 43.1 28 50.2 28C54.6 28 58.3 30.2 60 33.5C61.7 30.2 65.4 28 69.8 28C76.9 28 83 33.8 83 41.5C83 57.5 60 72 60 72Z"
            fill={`url(#lh-heart-${variant})`}
          />

          <path
            d="M60 37.5V56.5M52.5 44.5H67.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          <path
            d="M22.5 63.5C22.5 63.5 25.5 78.5 35.2 86.5C43 93 52.5 96.5 58 97.5C58.8 97.6 59.4 97 59.3 96.2C59 94.2 57.6 92.2 54.5 90.2C47 85.4 40.5 79.5 35.5 70.5C33.5 66.8 32 61.5 28.5 59.5C26 58.1 22.5 60.2 22.5 63.5Z"
            fill={`url(#lh-hands-${variant})`}
          />
          <path
            d="M97.5 63.5C97.5 63.5 94.5 78.5 84.8 86.5C77 93 67.5 96.5 62 97.5C61.2 97.6 60.6 97 60.7 96.2C61 94.2 62.4 92.2 65.5 90.2C73 85.4 79.5 79.5 84.5 70.5C86.5 66.8 88 61.5 91.5 59.5C94 58.1 97.5 60.2 97.5 63.5Z"
            fill={`url(#lh-hands-${variant})`}
          />
        </svg>
      </div>

      <div className="flex flex-col leading-tight">
        <span
          className={`font-serif-display font-bold tracking-tight ${titleClasses[size]} ${primaryText}`}
        >
          Loving Hands
        </span>
        {showTagline && (
          <span
            className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] ${secondaryText}`}
          >
            Charitable Trust
          </span>
        )}
      </div>
    </Link>
  );
}
