import { MapPin, Clock, Mail, LucideIcon } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-cream-50 py-24 md:py-32">
      <div className="container-narrow">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">Find Us</p>
            <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
              Come say
              <br />
              <span className="italic text-terracotta-600">namaste.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-800/75">
              Our kitchen runs out of one small space — drop in, see the stove,
              meet the team. We love that.
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2">
              <InfoCard icon={MapPin} title="Kitchen">
                OneDishMealCo Central Kitchen
                <br />
                Delivery Operations Hub
                <br />
                OneDishMealCo
              </InfoCard>
              <InfoCard icon={Clock} title="Hours">
                Tue – Sun · 11 AM – 9 PM
                <br />
                Orders close 6:30 PM
                <br />
                <span className="text-ink-800/60">Closed Mondays</span>
              </InfoCard>
              <InfoCard icon={Mail} title="Get in touch">
                <a
                  href="mailto:hello@onedishmealco.com"
                  className="block hover:text-terracotta-600"
                >
                  hello@onedishmealco.com
                </a>
                <a
                  href="tel:+919999999999"
                  className="block hover:text-terracotta-600"
                >
                  +91 99999 99999
                </a>
              </InfoCard>
              <InfoCard icon={MapPin} title="Delivery zone">
                7 km radius from kitchen.
                <br />
                Outside the zone? Message us — we&apos;ll figure it out.
              </InfoCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-ink-900/8 bg-cream-100 p-6">
      <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-terracotta-500/10 text-terracotta-600">
        <Icon size={18} strokeWidth={1.75} />
      </div>
      <div className="text-xs font-medium uppercase tracking-wider text-ink-800/60">
        {title}
      </div>
      <div className="mt-2 text-[15px] leading-relaxed text-ink-800">
        {children}
      </div>
    </div>
  );
}
