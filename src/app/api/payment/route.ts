import Stripe from "stripe";
import { NextResponse, NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";

export const runtime = "nodejs";

const getStripe = () => {
  const secret = process.env.STRIPE_SECRET;
  if (!secret) throw new Error("STRIPE_SECRET is not configured");
  return new Stripe(secret, {
    typescript: true,
    apiVersion: "2025-06-30.basil",
  });
};

export const GET = async () => {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const stripe = getStripe();
  const products = await stripe.prices.list({
    active: true,
    type: "recurring",
    limit: 10,
  });

  const plans = products.data.filter(
    (price) => price.nickname === "Pro" || price.nickname === "Unlimited",
  );

  return NextResponse.json(plans);
};

export const POST = async (req: NextRequest) => {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const stripe = getStripe();
  const body = await req.json().catch(() => null);
  const priceId = body?.priceId;

  if (typeof priceId !== "string" || !priceId) {
    return NextResponse.json(
      { message: "A priceId is required" },
      { status: 400 },
    );
  }

  const price = await stripe.prices.retrieve(priceId);
  if (
    !price.active ||
    price.type !== "recurring" ||
    (price.nickname !== "Pro" && price.nickname !== "Unlimited")
  ) {
    return NextResponse.json(
      { message: "This price is not available" },
      { status: 400 },
    );
  }

  const baseUrl = (
    process.env.NEXT_PUBLIC_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  const session = await stripe.checkout.sessions.create({
    line_items: [{ price: priceId, quantity: 1 }],
    mode: "subscription",
    client_reference_id: userId,
    metadata: {
      userId,
      priceId,
    },
    subscription_data: {
      metadata: {
        userId,
        priceId,
      },
    },
    success_url: `${baseUrl}/billing?checkout=success`,
    cancel_url: `${baseUrl}/billing?checkout=cancelled`,
  });

  return NextResponse.json(session.url);
};
