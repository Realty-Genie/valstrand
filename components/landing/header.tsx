'use client'

import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { ArrowCircleRightIcon } from "@phosphor-icons/react/dist/ssr";

export const Header = () => {
  const router = useRouter();

  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden">
      <div 
        className="absolute inset-0" 
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.6945 0.1724 132.67 / 0.2), transparent)"
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.03)_100%)] pointer-events-none" />
      
      <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
        <span className="mb-6 inline-block rounded-full border border-primary/30 px-4 py-1.5 text-xs uppercase tracking-widest text-primary sm:text-sm">
          LinkedIn Reputation Management for CEOs &amp; Leaders
        </span>
        <h1 className="max-w-4xl text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Your LinkedIn should open doors, not collect dust.{" "}
          <span className="text-primary">We make that happen.</span>
        </h1>

        <h2 className="mt-6 max-w-2xl text-center text-xs text-muted-foreground sm:text-sm">
          Done-for-you thought leadership, content creation, and audience growth — so you show up as the leader you already are.
        </h2>

        <div className="mt-10 flex flex-col items-center gap-3">
          <Button size="lg" className="h-12 gap-2 px-8" onClick={() => router.push("/contact")}>
            Start for $300 — First Month
            <ArrowCircleRightIcon className="size-5" weight="bold" />
          </Button>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Then $1000/mo. Cancel anytime. No long-term contracts.
          </p>
        </div>
      </div>
    </section>
  );
};
