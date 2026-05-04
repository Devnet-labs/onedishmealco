import { Instagram, MessageCircle, LucideIcon } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-ink-900/10 bg-cream-100">
      <div className="container-narrow py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-terracotta-600">
              <Logo className="h-9 w-9" />
              <span className="font-display text-lg font-semibold tracking-tight text-ink-900">
                OneDishMealCo
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-800/70">
              One dish, cooked carefully, every day. From the heart of our
              OneDishMealCo Central Kitchen.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Social
                href="https://wa.me/919999999999"
                label="WhatsApp"
                icon={MessageCircle}
              />
              <Social
                href="https://instagram.com/onedishmealco"
                label="Instagram"
                icon={Instagram}
              />
            </div>
          </div>

          <FooterCol title="Visit">
            <a href="#about">Our Story</a>
            <a href="#menu">This Week</a>
            <a href="#process">How It Works</a>
            <a href="#contact">Contact</a>
          </FooterCol>

          <FooterCol title="Legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/whatsapp-policy">WhatsApp Messaging Policy</a>
          </FooterCol>

          <FooterCol title="Business">
            <span className="text-ink-800/60">OneDishMealCo Pvt. Ltd.</span>
            <span className="text-ink-800/60">Category: Restaurant</span>
            <span className="text-ink-800/60">HQ: OneDishMealCo</span>
          </FooterCol>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink-900/10 pt-8 text-xs text-ink-800/55 md:flex-row md:items-center">
          <span>
            © {new Date().getFullYear()} OneDishMealCo. All rights reserved.
          </span>
          <span>Made slowly, with care · OneDishMealCo</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="md:col-span-2 lg:col-span-2 xl:col-span-2 [&>*]:block [&>a]:py-1 [&>a]:text-[15px] [&>a]:text-ink-800/75 [&>a:hover]:text-terracotta-600 [&>span]:py-1 [&>span]:text-[15px]">
      <div className="mb-4 text-xs font-medium uppercase tracking-wider text-ink-800/60">
        {title}
      </div>
      {children}
    </div>
  );
}

function Social({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-ink-900/15 text-ink-800 transition-colors hover:border-terracotta-500 hover:bg-terracotta-500 hover:text-cream-50"
    >
      <Icon size={16} strokeWidth={1.75} />
    </a>
  );
}
