"use server";

import { ensureMonthlyCredits } from "@/lib/credits";
import { ensureUser } from "@/lib/user";

export const onPaymentDetails = async () => {
  const user = await ensureUser();

  if (user) {
    const refreshed = await ensureMonthlyCredits(user.clerkId);

    return {
      credits: refreshed?.credits ?? "",
      tier: refreshed?.tier ?? "",
    };
  }

  return {
    credits: "",
    tier: "",
  };
};
