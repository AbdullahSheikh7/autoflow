import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/features",
  "/integrations",
  "/pricing",
  "/automation-templates",
  "/about",
  "/contact",
  "/docs(.*)",
  "/blog(.*)",
  "/privacy-policy",
  "/terms-of-service",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/clerk-webhook",
  "/api/webhooks/stripe",
  "/api/health",
  "/api/drive-activity/notification",
  "/api/payment/success",
]);

const isIgnoredRoute = createRouteMatcher([
  "/api/flow",
  "/api/cron/wait",
  "/api/cron/drive",
]);

export default clerkMiddleware(async (auth, req) => {
  if (isIgnoredRoute(req)) return;
  if (!isPublicRoute(req)) await auth.protect();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
