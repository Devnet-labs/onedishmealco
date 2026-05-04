"use client";

import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";

// Replace with the brand's verified WhatsApp Business number (E.164, no '+')
const WHATSAPP_NUMBER = "919999999999";

export default function WhatsAppOptIn() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [plates, setPlates] = useState("1");
  const [consentTx, setConsentTx] = useState(false); // transactional (order updates)
  const [consentMk, setConsentMk] = useState(false); // marketing (today's-dish nudge)
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = name.trim() && phone.trim().length >= 8 && consentTx;

  function buildMessage() {
    const lines = [
      `Hi OneDishMealCo — I'd like to place an order.`,
      `Name: ${name}`,
      `Plates: ${plates}`,
      consentMk
        ? `I also want today's-dish updates on WhatsApp.`
        : `Order updates only, please.`,
    ];
    return encodeURIComponent(lines.join("\n"));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    // Record the consent locally so the user can see what was captured.
    // In production, also POST { name, phone, consentTx, consentMk, ts } to your CRM
    // before opening WhatsApp — this is the audit trail Meta expects.
    setSubmitted(true);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildMessage()}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="order" className="bg-cream-100 py-24 md:py-32">
      <div className="container-narrow">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="eyebrow">Order on WhatsApp</p>
            <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
              Two lines.
              <br />
              <span className="italic text-terracotta-600">Dinner sorted.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-800/75">
              We use WhatsApp Business to confirm orders and send delivery
              updates. You stay in control — opt out any time by replying{" "}
              <code className="rounded bg-ink-900/8 px-1.5 py-0.5 text-sm">
                STOP
              </code>
              .
            </p>

            <ul className="mt-8 space-y-3 text-[15px] text-ink-800/75">
              <Bullet>Order confirmation & ETA — every order</Bullet>
              <Bullet>Optional today&apos;s-dish nudge — at most once a day</Bullet>
              <Bullet>Reply <code className="font-mono text-sm">STOP</code> to unsubscribe</Bullet>
              <Bullet>We never share your number with third parties</Bullet>
            </ul>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-ink-900/8 bg-cream-50 p-8 shadow-[0_30px_80px_-30px_rgba(26,18,12,0.2)] md:p-10"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Your name">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Asha"
                    className="input"
                  />
                </Field>
                <Field label="WhatsApp number">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="input"
                  />
                </Field>
              </div>

              <Field className="mt-5" label="Number of plates">
                <select
                  value={plates}
                  onChange={(e) => setPlates(e.target.value)}
                  className="input"
                >
                  {["1", "2", "3", "4", "5+"].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </Field>

              <fieldset className="mt-7 space-y-4 border-t border-ink-900/8 pt-7">
                <legend className="sr-only">Consent</legend>

                <Consent
                  required
                  checked={consentTx}
                  onChange={setConsentTx}
                  label={
                    <>
                      <strong className="font-semibold text-ink-900">
                        I agree to receive order-related WhatsApp messages
                      </strong>{" "}
                      from OneDishMealCo (order confirmation, delivery ETA,
                      payment receipts).{" "}
                      <span className="text-ink-800/60">
                        Required to place an order.
                      </span>
                    </>
                  }
                />

                <Consent
                  checked={consentMk}
                  onChange={setConsentMk}
                  label={
                    <>
                      I&apos;d like the optional <em>today&apos;s-dish</em>{" "}
                      message — at most once a day, around 11 AM. Reply{" "}
                      <code className="font-mono text-sm">STOP</code> any time
                      to unsubscribe.
                    </>
                  }
                />
              </fieldset>

              <p className="mt-6 text-xs leading-relaxed text-ink-800/60">
                By continuing you agree to our{" "}
                <a
                  href="/privacy-policy"
                  className="underline hover:text-terracotta-600"
                >
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="/terms" className="underline hover:text-terracotta-600">
                  Terms of Service
                </a>
                . Standard messaging rates may apply. We use WhatsApp Business
                Platform — your number is processed by Meta under their{" "}
                <a
                  href="https://www.whatsapp.com/legal/business-policy/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-terracotta-600"
                >
                  Business Messaging Policy
                </a>
                .
              </p>

              <button
                type="submit"
                disabled={!canSubmit}
                className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                <MessageCircle size={16} />
                {submitted ? "Opening WhatsApp…" : "Continue on WhatsApp"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1 grid h-4 w-4 place-items-center rounded-full bg-terracotta-500/15 text-terracotta-600">
        <Check size={11} strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
  );
}

function Field({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-ink-800/70">
        {label}
      </span>
      {children}
      <style jsx>{`
        :global(.input) {
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgba(26, 18, 12, 0.12);
          background: #fffbf5;
          padding: 0.85rem 1rem;
          font-size: 0.95rem;
          color: #1a120c;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        :global(.input:focus) {
          border-color: #c85d3f;
          box-shadow: 0 0 0 3px rgba(200, 93, 63, 0.15);
        }
      `}</style>
    </label>
  );
}

function Consent({
  checked,
  onChange,
  label,
  required = false,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl p-3 -mx-3 transition-colors hover:bg-cream-100">
      <input
        type="checkbox"
        checked={checked}
        required={required}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-terracotta-500"
      />
      <span className="text-sm leading-relaxed text-ink-800/85">{label}</span>
    </label>
  );
}
