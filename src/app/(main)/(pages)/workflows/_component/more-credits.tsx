"use client";

import { Card, CardContent, CardDescription } from "@/components/ui/card";
import { useBilling } from "@/providers/billing-provider";
import React from "react";

const MoreCredits = () => {
  const { credits } = useBilling();

  if (credits !== "0") return null;

  return (
    <Card>
      <CardContent className="p-6">
        <CardDescription>You are out of credits</CardDescription>
      </CardContent>
    </Card>
  );
};

export default MoreCredits;
