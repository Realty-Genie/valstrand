import Image from "next/image";

export const WhatWeAre = () => {
  return (
    <section className="w-full">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 lg:gap-16 lg:px-4 lg:py-24 sm:px-6 mt-16">
        <div className="flex flex-col justify-center order-2 lg:order-1 lg:pr-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center lg:text-left">
            Built for executives who don&apos;t have time to post.
          </h1>
          <h2 className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
            Pioneer is a done-for-you LinkedIn engine for CEOs, founders,
            and senior leaders. We capture your voice, write in your tone, run
            your engagement, and grow a real audience around you — while you
            spend 30 minutes a week on approvals. No ghostwritten fluff. No
            generic executive filler. Just the leader you already are, finally
            showing up where it matters.
          </h2>
        </div>
        <div className="relative order-2 aspect-[3/3] w-full mb-12 mt-10">
          <Image src="/Urgent-bro.svg" alt="Background" fill priority />
        </div>
      </div>
    </section>
  );
};
