"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { Container } from "./section";

const navItems = [
  { title: "Features", href: "/features" },
  { title: "Integrations", href: "/integrations" },
  { title: "Pricing", href: "/pricing" },
  { title: "Templates", href: "/automation-templates" },
  { title: "Docs", href: "/docs" },
  { title: "Blog", href: "/blog" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === href : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#020208]/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                isActive(item.href)
                  ? "bg-white/[0.06] text-white"
                  : "text-white/60 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/sign-in"
            className="hidden rounded-full px-3.5 py-2 text-sm text-white/70 transition-colors hover:text-white sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-[linear-gradient(135deg,#1C166E,#020208)] px-4 py-2 text-sm font-medium text-white shadow-[inset_1px_1px_4px_rgba(255,255,255,0.18),0_0_20px_rgba(109,99,251,0.25)] transition-colors hover:border-[#6D63FB]/60 sm:inline-flex"
          >
            Get started
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-white/[0.06] bg-[#020208]/95 lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  isActive(item.href)
                    ? "bg-white/[0.06] text-white"
                    : "text-white/70 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.title}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-white/[0.06] pt-3">
              <Link
                href="/sign-in"
                className="rounded-xl px-3 py-2.5 text-sm text-white/70 hover:bg-white/[0.04] hover:text-white"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="rounded-xl bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] px-3 py-2.5 text-center text-sm font-medium text-white"
              >
                Get started free
              </Link>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
