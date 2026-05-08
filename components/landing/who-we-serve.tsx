"use client";

import Image from "next/image";
import {
  Crown,
  Rocket,
  Bank,
  Briefcase,
} from "@phosphor-icons/react/dist/ssr";

const industries = [
  {
    title: "CEOs and C-suite leaders raising profile",
    icon: Crown,
  },
  {
    title: "Founders building inbound and recruiting top talent",
    icon: Rocket,
  },
  {
    title: "PE, VC, and finance leaders attracting deal flow",
    icon: Bank,
  },
  {
    title: "Operators and industry experts building authority",
    icon: Briefcase,
  },
];

export const WhoWeServe = () => {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 lg:gap-20">
        <div className="order-2 lg:order-2 flex flex-col justify-center lg:pr-12">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center lg:text-left">
            Built for the leaders who can&apos;t afford a weak LinkedIn.
          </h1>
          <h2 className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
            We work with executives whose presence drives pipeline, recruiting,
            fundraising, and reputation. If buyers, investors, partners, or top
            talent are about to Google you — your LinkedIn shouldn&apos;t be the
            weakest part of that search.
          </h2>
          <div className="mt-10 flex flex-col gap-4">
            {industries.map((industry, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 rounded-none border px-7 py-4 transition-colors hover:bg-muted/50"
              >
                <industry.icon className="size-7 shrink-0 text-primary m-2" weight="duotone" />
                <span className="text-sm sm:text-base">{industry.title}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative order-2 lg:order-1 aspect-square w-full lg:mt-0">
          <Image src="/Buffer-bro.svg" alt="Software illustration" fill priority />
        </div>
      </div>
    </section>
  );
};
