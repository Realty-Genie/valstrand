import type { Metadata } from "next";
import { HowWeWork } from "@/components/landing/how-we-work";

export const metadata: Metadata = {
  title: "How it works — Pioneer",
  description:
    "Four steps from kickoff to compounding LinkedIn presence — onboarding, strategy, content, and growth.",
};

export default function HowItWorksPage() {
  return <HowWeWork />;
}
