import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import React from "react";

type Props = {
  tier: string;
  credits: number;
};

const CreditTracker = ({ credits, tier }: Props) => {
  const limit = tier === "Free" || !tier ? 10 : 100;
  const isUnlimited = tier === "Unlimited";
  const available = Number.isFinite(credits)
    ? Math.min(Math.max(credits, 0), limit)
    : 0;
  const percent = isUnlimited ? 100 : (available / limit) * 100;

  return (
    <div className="p-6">
      <Card className="p-6">
        <CardContent className="flex flex-col gap-6">
          <CardTitle className="font-light">Credit Tracker</CardTitle>
          <Progress value={percent} className="w-full" />
          <div className="flex justify-end">
            <p>
              {isUnlimited ? "Unlimited" : `${available}/${limit}`}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreditTracker;
