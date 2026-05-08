import { UserCircleIcon, StarIcon } from "@phosphor-icons/react/dist/ssr";

const testimonials = [
  {
    name: "CEO, Series B SaaS",
    role: "Technology · 200–500 employees",
    quote:
      "Within 60 days my inbound pipeline shifted noticeably. Two board members reached out after seeing my posts. I hadn't changed anything except my LinkedIn presence.",
  },
  {
    name: "Managing Director, PE Fund",
    role: "Financial Services · Private Equity",
    quote:
      "The team nailed my voice from week one. My network grew by 4,000 targeted connections in 3 months. Worth every dollar — this is a business development channel, not social media.",
  },
  {
    name: "Chief Revenue Officer",
    role: "Enterprise Software · GTM Leader",
    quote:
      "I was skeptical someone else could write like me. They were better at capturing my POV than I was. I've been referred three new clients directly from LinkedIn content.",
  },
  {
    name: "Founder & CEO",
    role: "Professional Services · 50 employees",
    quote:
      "I went from 900 to 11,000 followers in 5 months. More importantly, the quality of my audience changed — actual decision-makers engaging with my content every week.",
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="w-full px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-widest text-primary sm:text-sm">
          Testimonials
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          What executives are saying
        </h1>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          Identities kept private at client request. Results are real.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {testimonials.map((t, idx) => (
            <article
              key={idx}
              className="rounded-lg border border-black/5 bg-[#faf7ed] p-6 sm:p-7"
            >
              <header className="flex items-center gap-3">
                <UserCircleIcon
                  className="size-10 shrink-0 text-muted-foreground/60"
                  weight="thin"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold sm:text-base">
                    {t.name}
                  </span>
                  <span className="text-xs text-muted-foreground sm:text-sm">
                    {t.role}
                  </span>
                </div>
              </header>

              <div className="mt-5 flex items-center gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="size-3.5" weight="fill" />
                ))}
              </div>

              <blockquote className="mt-4 text-sm italic leading-relaxed text-foreground/80 sm:text-base">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
