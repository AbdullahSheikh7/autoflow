import Link from "next/link";
import { siteConfig } from "@/lib/marketing";
import { Logo } from "./logo";
import { Container } from "./section";

const columns = [
  {
    title: "Product",
    links: [
      { title: "Features", href: "/features" },
      { title: "Integrations", href: "/integrations" },
      { title: "Pricing", href: "/pricing" },
      { title: "Templates", href: "/automation-templates" },
    ],
  },
  {
    title: "Resources",
    links: [
      { title: "Documentation", href: "/docs" },
      { title: "Getting started", href: "/docs/getting-started" },
      { title: "Blog", href: "/blog" },
      { title: "Changelog", href: "/blog/introducing-autoflow" },
    ],
  },
  {
    title: "Company",
    links: [
      { title: "About", href: "/about" },
      { title: "Contact", href: "/contact" },
      { title: "Sign in", href: "/sign-in" },
      { title: "Get started", href: "/sign-up" },
    ],
  },
  {
    title: "Legal",
    links: [
      { title: "Privacy policy", href: "/privacy-policy" },
      { title: "Terms of service", href: "/terms-of-service" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#020208]">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-white/50">
              Visual automation for the tools you already use. Connect Google
              Drive, Slack, Discord, and Notion — then let your busywork run
              itself.
            </p>
            <div className="flex items-center gap-4 text-sm text-white/50">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                GitHub
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="transition-colors hover:text-white"
              >
                Email
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <p className="text-sm font-medium text-white">
                  {column.title}
                </p>
                {column.links.map((link) => (
                  <Link
                    key={link.href + link.title}
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} AutoFlow. Built by{" "}
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-white/60 transition-colors hover:text-white"
            >
              Abdullah Sheikh
            </a>
            .
          </p>
          <p>Made for people who would rather build than copy-paste.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
