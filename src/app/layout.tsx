import { ThemeProvider } from "@/providers/theme-provider";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import TooltipProvider from "@/providers/tooltip-provider";
import { ClerkProvider } from "@clerk/nextjs";
import ModalProvider from "@/providers/modal-provider";
import { Toaster } from "@/components/ui/sonner";
import { BillingProvider } from "@/providers/billing-provider";
import { siteConfig } from "@/lib/marketing";

const font = DM_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: "AutoFlow",
  title: {
    default: "AutoFlow — Automate your workflow",
    template: "%s | AutoFlow",
  },
  description: siteConfig.description,
  keywords: [
    "automation",
    "workflow automation",
    "Google Drive automation",
    "Slack automation",
    "Discord automation",
    "Notion automation",
    "no-code automation",
    "AutoFlow",
  ],
  authors: [{ name: "Abdullah Sheikh" }],
  creator: "Abdullah Sheikh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: "AutoFlow",
    title: "AutoFlow — Automate your workflow",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoFlow — Automate your workflow",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body className={`${font.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ClerkProvider afterSignOutUrl="/">
            <ModalProvider>
              <TooltipProvider>
                <BillingProvider>{children}</BillingProvider>
                <Toaster />
              </TooltipProvider>
            </ModalProvider>
          </ClerkProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
