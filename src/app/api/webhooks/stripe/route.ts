import Stripe from "stripe";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { creditsForTier } from "@/lib/credits";

export const runtime = "nodejs";

const getStripe = () => {
  const secret = process.env.STRIPE_SECRET;
  if (!secret) throw new Error("STRIPE_SECRET is not configured");
  return new Stripe(secret, {
    typescript: true,
    apiVersion: "2025-06-30.basil",
  });
};

export const POST = async (req: Request) => {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secret) {
    console.error("STRIPE_WEBHOOK_SECRET is not configured");
    return NextResponse.json(
      { message: "Webhook secret is not configured" },
      { status: 500 },
    );
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { message: "Missing stripe-signature header" },
      { status: 400 },
    );
  }

  const stripe = getStripe();
  const body = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch (error) {
    console.error("Invalid Stripe webhook signature:", error);
    return NextResponse.json(
      { message: "Invalid webhook signature" },
      { status: 400 },
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    if (
      session.payment_status !== "paid" &&
      session.payment_status !== "no_payment_required"
    ) {
      return NextResponse.json({ received: true });
    }

    const clerkId =
      session.client_reference_id ?? session.metadata?.userId ?? null;

    if (!clerkId) {
      console.error("Stripe session is missing a Clerk user id", session.id);
      return NextResponse.json({ received: true });
    }

    const fullSession = await stripe.checkout.sessions.retrieve(session.id, {
      expand: ["line_items.data.price"],
    });

    const nickname = fullSession.line_items?.data[0]?.price?.nickname ?? "";
    const tier =
      nickname === "Unlimited" ? "Unlimited" : nickname === "Pro" ? "Pro" : null;

    // Never downgrade a paying customer because a Stripe price is mislabeled.
    if (!tier) {
      console.error(
        "Stripe price nickname does not map to a plan:",
        nickname || "(empty)",
        session.id,
      );
      return NextResponse.json({ received: true });
    }

    const user = await db.user.findUnique({
      where: { clerkId },
      select: { id: true },
    });

    if (!user) {
      console.error("No local user found for Stripe session", session.id);
      return NextResponse.json({ received: true });
    }

    await db.user.update({
      where: { clerkId },
      data: {
        tier,
        credits: creditsForTier(tier),
        creditsResetAt: new Date(),
      },
    });
  }

  return NextResponse.json({ received: true });
};
