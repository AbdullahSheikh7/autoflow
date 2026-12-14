"use server";

import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";

export const getUserData = async (_id?: string) => {
  const { userId } = await auth();
  if (!userId) return null;

  const user_info = await db.user.findUnique({
    where: {
      clerkId: userId,
    },
    include: {
      connections: true,
    },
  });

  return user_info;
};
