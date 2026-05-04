const steps = [
  {
    n: "01",
    title: "Message us on WhatsApp",
    body: "Tell us how many plates. That's all the form you need.",
  },
  {
    n: "02",
    title: "We confirm & cook",
    body: "Order locks at 6:30 PM. We start the stove right after.",
  },
  {
    n: "03",
    title: "Hot at your door",
    body: "Packed in insulated boxes. With you in 45 minutes, max.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-ink-900 py-24 text-cream-50 md:py-32">
      <div className="container-narrow">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow !text-saffron-400 [&::before]:!bg-saffron-400">
              How It Works
            </p>
            <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight md:text-5xl">
              Three taps.
              <br />
              <span className="italic text-saffron-400">One good meal.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-50/70">
              We built ordering around the conversation people are already
              having — on WhatsApp, in two lines, like asking a friend.
            </p>
          </div>

          <div className="md:col-span-7">
            <ol className="space-y-2">
              {steps.map((s) => (
                <li
                  key={s.n}
                  className="group flex items-start gap-6 rounded-2xl border border-cream-50/8 p-6 transition-colors hover:border-saffron-400/40 md:p-8"
                >
                  <span className="font-display text-3xl font-light text-saffron-400 md:text-4xl">
                    {s.n}
                  </span>
                  <div className="flex-1 pt-1">
                    <h3 className="font-display text-xl font-medium text-cream-50 md:text-2xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-cream-50/65">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
