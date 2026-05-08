"use client";

import { Microphone, Calendar, PencilLine, ChartLineUp } from "@phosphor-icons/react/dist/ssr";

const steps = [
  {
    icon: Microphone,
    title: "01 — Onboarding & voice capture",
    description: "A 45-minute session where we extract your story, expertise, opinions, and goals. We build a voice profile so everything sounds like you — not a generic executive.",
  },
  {
    icon: Calendar,
    title: "02 — Strategy & content calendar",
    description: "Your dedicated strategist builds a 30-day content plan around your goals — pipeline, recruiting, fundraising, or industry authority.",
  },
  {
    icon: PencilLine,
    title: "03 — Content creation & your approval",
    description: "We write and queue everything. You review in under 30 minutes, approve with one click, and we handle publishing, engagement, and replies daily.",
  },
  {
    icon: ChartLineUp,
    title: "04 — Grow, iterate, compound",
    description: "Monthly performance reviews and strategy refinement. Your audience and authority compound with every month you're active.",
  },
];

export const HowWeWork = () => {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            How it works
          </h1>
          <h2 className="mt-6 max-w-2xl mx-auto text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
            Four steps from kickoff to compounding presence — designed so the
            only thing on your calendar is a 30-minute weekly approval.
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center rounded-none border p-8 transition-colors hover:bg-muted/50"
            >
              <step.icon className="size-10 text-primary" weight="duotone" />
              <h3 className="mt-4 text-base font-semibold sm:text-lg">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
