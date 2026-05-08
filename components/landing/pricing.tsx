"use client";

import { useRouter } from "next/navigation";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

const features = [
  "8–12 posts/month",
  "Daily engagement & replies",
  "Weekly content brief call",
  "Dedicated content strategist",
  "2 thought leadership articles",
  "Targeted audience growth",
  "Monthly performance report",
  "Cancel anytime",
];

export const Pricing = () => {
  const router = useRouter();

  return (
    <section id="pricing" className="w-full px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-widest text-primary sm:text-sm">
          Pricing
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Simple, flat pricing. No surprises.
        </h1>

        <div className="relative mt-10 overflow-hidden rounded-xl bg-[#0d1942] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/10 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 top-6 size-48 rounded-full border border-primary/15"
          />

          <div className="relative">
            <span className="inline-block rounded-full border border-primary/40 px-4 py-1.5 text-xs text-primary sm:text-sm">
              Full-Service Executive Plan
            </span>

            <div className="mt-8 flex items-end gap-3">
              <span className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                $1,000
              </span>
              <span className="mb-2 text-base text-white/60 sm:text-lg">
                / month
              </span>
            </div>

            <p className="mt-4 text-sm text-primary sm:text-base">
              → First month just $300 — try it with zero risk.
            </p>

            <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-white/90 sm:text-base">
                  <span
                    aria-hidden
                    className="flex size-4 shrink-0 items-center justify-center rounded-full border border-primary/60"
                  >
                    <span className="size-2 rounded-full bg-primary" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => router.push("/contact")}
              className="mt-10 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-4 text-sm font-semibold text-[#0d1942] transition-colors hover:bg-primary/90 sm:text-base"
            >
              Get started for $300
              <ArrowRightIcon className="size-5" weight="bold" />
            </button>

            <p className="mt-5 text-center text-xs text-primary/80 sm:text-sm">
              No contracts. No setup fees. Billed monthly after trial.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
