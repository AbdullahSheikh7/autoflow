import crypto from "crypto";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const verifyClerkSignature = (
  payload: string,
  headers: Headers,
  secret: string,
) => {
  const id = headers.get("svix-id");
  const timestamp = headers.get("svix-timestamp");
  const signatureHeader = headers.get("svix-signature");

  if (!id || !timestamp || !signatureHeader) return false;

  const timestampNumber = Number.parseInt(timestamp, 10);
  if (
    !Number.isFinite(timestampNumber) ||
    Math.abs(Date.now() / 1000 - timestampNumber) > 5 * 60
  ) {
    return false;
  }

  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const expected = crypto
    .createHmac("sha256", key)
    .update(`${id}.${timestamp}.${payload}`)
    .digest("base64");

  const expectedBuffer = Buffer.from(expected);

  return signatureHeader
    .split(" ")
    .map((part) => part.split(",")[1])
    .filter((value): value is string => Boolean(value))
    .some((candidate) => {
      const candidateBuffer = Buffer.from(candidate);
      return (
        candidateBuffer.length === expectedBuffer.length &&
        crypto.timingSafeEqual(candidateBuffer, expectedBuffer)
      );
    });
};

export const POST = async (req: Request) => {
  try {
    const payload = await req.text();
    const secret = process.env.CLERK_WEBHOOK_SECRET;

    if (secret) {
      if (!verifyClerkSignature(payload, req.headers, secret)) {
        return NextResponse.json(
          { message: "Invalid webhook signature" },
          { status: 400 },
        );
      }
    } else if (process.env.NODE_ENV === "production") {
      console.error("CLERK_WEBHOOK_SECRET is not configured");
      return NextResponse.json(
        { message: "Webhook secret is not configured" },
        { status: 500 },
      );
    }

    const event = JSON.parse(payload);
    const { id, email_addresses, image_url, first_name } = event?.data ?? {};

    if (!id) {
      return NextResponse.json({ message: "Missing user id" }, { status: 400 });
    }

    if (event?.type === "user.deleted") {
      try {
        await db.$transaction([
          db.connections.deleteMany({ where: { userId: id } }),
          db.discordWebhook.deleteMany({ where: { userId: id } }),
          db.notion.deleteMany({ where: { userId: id } }),
          db.slack.deleteMany({ where: { userId: id } }),
          db.workflows.deleteMany({ where: { userId: id } }),
          db.localGoogleCredential.deleteMany({
            where: { user: { clerkId: id } },
          }),
          db.user.deleteMany({ where: { clerkId: id } }),
        ]);
      } catch (error) {
        console.error("Could not delete user:", error);
      }
      return NextResponse.json({ received: true });
    }

    if (event?.type === "user.created" || event?.type === "user.updated") {
      const email = email_addresses?.[0]?.email_address;

      if (!email) {
        return NextResponse.json({ received: true });
      }

      await db.user.upsert({
        where: { clerkId: id },
        update: {
          email,
          name: first_name ?? "",
          profileImage: image_url ?? "",
        },
        create: {
          clerkId: id,
          email,
          name: first_name ?? "",
          profileImage: image_url ?? "",
        },
      });
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Error handling Clerk webhook:", error);
    return NextResponse.json(
      { message: "Error updating user in the database" },
      { status: 500 },
    );
  }
};
