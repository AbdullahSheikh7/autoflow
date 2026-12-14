import React from "react";
import BillingDashboard from "./_components/billing-dashboard";

type Props = {
  searchParams?: Promise<{ [key: string]: string | undefined }>;
};

const Billing = async ({ searchParams }: Props) => {
  const { checkout } = (await searchParams) ?? {};

  return (
    <div className="flex flex-col gap-4">
      <h1 className="sticky top-0 z-[10] flex items-center justify-between border-b bg-background/50 p-6 text-4xl backdrop-blur-lg">
        <span>Billing</span>
      </h1>
      {checkout === "success" && (
        <div className="mx-6 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          Payment received. Your plan will update as soon as Stripe confirms it.
        </div>
      )}
      {checkout === "cancelled" && (
        <div className="mx-6 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-300">
          Checkout was cancelled. You have not been charged.
        </div>
      )}
      <BillingDashboard />
    </div>
  );
};

export default Billing;
