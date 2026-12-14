"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Stripe } from "stripe";

type Props = {
  onPayment: (id: string) => void;
  tier: string;
  products: Stripe.Price[];
};

const SubscriptionCard = ({ onPayment, products, tier }: Props) => {
  return (
    <>
      <section className="flex w-full justify-center md:flex-row flex-col gap-6">
        {products &&
          products.map((product: Stripe.Price) => (
            <Card className="p-3" key={product.id}>
              <CardHeader>
                <CardTitle>{product.nickname}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <CardDescription>
                  {product.nickname === "Unlimited"
                    ? "Unlimited automation credits for teams that automate everything."
                    : product.nickname === "Pro"
                      ? "100 automation credits every month for small teams."
                      : "10 automation credits every month to get started."}
                </CardDescription>
                <div className="flex justify-between">
                  <p>
                    {product.nickname === "Free"
                      ? "10"
                      : product.nickname === "Pro"
                        ? "100"
                        : "Unlimited"}{" "}
                    credits
                  </p>
                  <p className="font-bold">
                    {product.nickname === "Free"
                      ? "Free"
                      : product.nickname === "Pro"
                        ? "29.99"
                        : "99.99"}
                    /mo
                  </p>
                </div>
                {product.nickname == tier ? (
                  <Button disabled variant="outline">
                    Active
                  </Button>
                ) : (
                  <Button
                    onClick={() => onPayment(product.id)}
                    variant="outline"
                  >
                    Purchase
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
      </section>
    </>
  );
};

export default SubscriptionCard;
