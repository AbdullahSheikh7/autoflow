import Link from "next/link";
import { cx } from "./section";

export function Logo({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="AutoFlow home"
      className={cx(
        "group inline-flex items-center gap-2.5 text-white",
        className,
      )}
    >
      <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-[10px] bg-[linear-gradient(135deg,#6D63FB,#1C166E)] shadow-[inset_1px_1px_4px_rgba(255,255,255,0.25),0_0_24px_rgba(109,99,251,0.35)]">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="5" cy="6" r="2.2" fill="white" />
          <circle cx="19" cy="6" r="2.2" fill="white" />
          <circle cx="12" cy="18" r="2.2" fill="white" />
          <path
            d="M6.8 7.4 11 16.2M17.2 7.4 13 16.2M7.2 6h9.6"
            stroke="white"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.75"
          />
        </svg>
      </span>
      <span className="text-xl font-semibold tracking-tight">
        AutoFlow<span className="text-[#8f87ff]">.</span>
      </span>
    </Link>
  );
}
