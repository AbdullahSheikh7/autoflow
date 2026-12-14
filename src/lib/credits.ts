import { db } from "@/lib/db";

const RESET_INTERVAL_MS = 30 * 24 * 60 * 60 * 1000;

export const creditsForTier = (tier: string | null | undefined) => {
  if (tier === "Unlimited") return "Unlimited";
  if (tier === "Pro") return "100";
  return "10";
};

/**
 * Lazily resets monthly credits. This keeps the promise made on the pricing
 * page without needing a separate cron job.
 */
export const ensureMonthlyCredits = async (clerkId: string) => {
  const user = await db.user.findUnique({
    where: { clerkId },
    select: { tier: true, credits: true, creditsResetAt: true },
  });

  if (!user) return null;

  if (user.tier === "Unlimited") {
    if (user.credits === "Unlimited") return user;
    return db.user.update({
      where: { clerkId },
      data: { credits: "Unlimited" },
      select: { tier: true, credits: true, creditsResetAt: true },
    });
  }

  if (Date.now() - user.creditsResetAt.getTime() < RESET_INTERVAL_MS) {
    return user;
  }

  return db.user.update({
    where: { clerkId },
    data: {
      credits: creditsForTier(user.tier),
      creditsResetAt: new Date(),
    },
    select: { tier: true, credits: true, creditsResetAt: true },
  });
};
