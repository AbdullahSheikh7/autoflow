import { clsx } from "clsx";
import Link from "next/link";

type Props = {
  href: string;
  title: string;
  variant?: "solid" | "outline" | "ghost" | string;
  className?: string;
};

const Button = ({ href, title, variant = "solid", className }: Props) => {
  return (
    <span
      className={clsx(
        "inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm font-medium transition-colors",
        {
          "border-[#6D63FB]/60 bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] text-white hover:brightness-110":
            variant === "solid",
          "border-white/15 bg-white/[0.03] text-white hover:border-white/30 hover:bg-white/[0.06]":
            variant === "outline",
          "border-transparent bg-transparent text-white/70 hover:text-white":
            variant === "ghost",
        },
        className,
      )}
    >
      <Link href={href}>{title}</Link>
    </span>
  );
};

export default Button;
