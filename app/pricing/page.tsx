import type { Metadata } from "next";
import { Pricing } from "@/components/landing/pricing";

export const metadata: Metadata = {
  title: "Pricing — Pioneer",
  description:
    "Simple, flat pricing. $1,000/month for the Full-Service Executive Plan. First month just $300.",
};

export default function PricingPage() {
  return <Pricing />;
}
