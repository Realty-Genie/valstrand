const proofs = [
  {
    prefix: "",
    number: 50,
    suffix: "+",
    text: "Executives currently served",
  },
  {
    prefix: "",
    number: 3.2,
    suffix: "x",
    text: "Average follower growth",
  },
  {
    prefix: "",
    number: 4.8,
    suffix: "★",
    text: "Average client rating",
  },
];

export const ProofStrip = () => {
  return (
    <section className="w-full border-y bg-muted/30">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:gap-4 lg:py-16">
        {proofs.map((proof, idx) => (
          <div key={idx} className="flex flex-col items-center text-center">
            <div className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-muted-foreground">{proof.prefix}</span>
              {proof.number}
              <span className="text-primary">{proof.suffix}</span>
            </div>
            <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground sm:text-sm">
              {proof.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
