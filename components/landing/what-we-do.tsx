"use client";

import { Article, ChatCircle, UsersThree } from "@phosphor-icons/react/dist/ssr";

const cards = [
  {
    title: "Thought Leadership Content",
    description:
      "Weekly long-form posts rooted in your expertise. Written to position you as the go-to voice in your industry, not generic executive filler.",
    icon: Article,
  },
  {
    title: "Audience Engagement",
    description:
      "Meaningful replies, proactive commenting, and strategic connection requests. We build real relationships at scale, every day.",
    icon: ChatCircle,
  },
  {
    title: "Audience Building",
    description:
      "Targeted follower growth to expand your network with the right people — investors, clients, partners, top talent.",
    icon: UsersThree,
  },
];

export const WhatWeDo = () => {
  return (
    <section className="flex w-full items-center justify-center">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-1 lg:gap-16 lg:px-4 lg:py-24 sm:px-6">
        <div className="flex flex-col justify-center items-center lg:items-start order-1 lg:order-1 lg:pr-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center leading-tight break-words">
            Your full-service LinkedIn engine
          </h1>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start justify-start rounded-none border p-8 transition-colors hover:bg-muted/50 min-h-[200px]"
              >
                <card.icon className="size-10 text-primary" weight="duotone" />
                <h3 className="mt-4 text-base font-semibold sm:text-lg">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
