import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

/**
 * Makes sure the Clerk user has a matching local row. Clerk webhooks normally
 * create this row, but this covers webhook delivery delays (and local dev).
 */
export const ensureUser = async () => {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  const email = clerkUser.emailAddresses[0]?.emailAddress;
  if (!email) return null;

  return db.user.upsert({
    where: { clerkId: clerkUser.id },
    update: {},
    create: {
      clerkId: clerkUser.id,
      email,
      name: clerkUser.firstName ?? "",
      profileImage: clerkUser.imageUrl ?? "",
    },
  });
};
