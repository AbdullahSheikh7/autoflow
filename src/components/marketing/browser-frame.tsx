import Image from "next/image";
import { cx } from "./section";

export function BrowserFrame({
  src,
  alt,
  width = 2024,
  height = 1310,
  url = "app.autoflow.dev/workflows",
  className,
  priority,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  url?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cx(
        "overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A12] shadow-[0_30px_120px_-30px_rgba(109,99,251,0.45)]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.08] bg-white/[0.03] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <div className="mx-auto hidden w-full max-w-xs items-center justify-center rounded-md border border-white/[0.06] bg-black/30 px-3 py-1 text-[11px] text-white/40 sm:flex">
          {url}
        </div>
        <span className="hidden w-12 sm:block" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}
