import type { Metadata } from "next";
import { Testimonials } from "@/components/landing/testimonials";

export const metadata: Metadata = {
  title: "Testimonials — Pioneer",
  description:
    "What executives say about working with us. Identities kept private at client request. Results are real.",
};

export default function TestimonialsPage() {
  return <Testimonials />;
}
