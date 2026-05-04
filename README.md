# OneDishMealCo

Single-page restaurant site, built with Next.js 14 (App Router) + TypeScript + Tailwind CSS, statically exportable.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build (static export)

```bash
npm run build        # output: ./out/  (drop on any static host)
```

The site is configured for `output: 'export'`, so `out/` works on Netlify, Cloudflare Pages, S3, GitHub Pages, etc.

## Pages

- `/` — single-page site (Hero, About, Menu, Process, WhatsApp Opt-in, Contact, Footer)
- `/privacy-policy` — required for WhatsApp Business API approval
- `/terms` — required for WhatsApp Business API approval
- `/whatsapp-policy` — explicit messaging policy (opt-in / categories / opt-out)

## Before going live — replace placeholders

Search-replace these across the project:

| Placeholder | Where | Replace with |
|---|---|---|
| `919999999999` | `components/WhatsAppOptIn.tsx`, `Footer.tsx`, `Contact.tsx` | Your verified WhatsApp Business number, E.164, no `+` |
| `hello@onedishmealco.com` | Footer, Contact, Terms | Your business email |
| `privacy@onedishmealco.com` | Privacy Policy, WhatsApp Policy | Your privacy contact |
| `12, Ground Floor, Indira Nagar...` | Contact, Privacy, Terms | Real address |
| `OneDishMealCo Pvt. Ltd.` | Footer, Privacy, Terms | Legal entity name |
| `May 4, 2026` | Privacy, Terms, WhatsApp Policy | Current date when you publish |

## WhatsApp Business API — what's already implemented

Meta's reviewers check for these and the site covers them:

- **Public Privacy Policy** at `/privacy-policy` — names the controller, explains data use, lists rights, references Meta's Business Messaging Policy.
- **Public Terms of Service** at `/terms` — covers ordering, refunds, acceptable use, allergens, and WhatsApp message categories.
- **WhatsApp Messaging Policy** at `/whatsapp-policy` — opt-in mechanism, message categories (transactional / marketing / service), frequency, opt-out (`STOP` / `STOP ALL`), and a list of messages we don't send.
- **Explicit, granular opt-in** in `components/WhatsAppOptIn.tsx`:
  - Required checkbox for transactional messages.
  - Separate optional checkbox for marketing.
  - Discloses what each category contains and how to unsubscribe.
  - Links to Privacy Policy, Terms, and Meta's Business Messaging Policy.
- **Verified business profile data** in the footer — legal entity name, category, country.
- **Commerce Policy compliance** — only food we cook ourselves; no prohibited categories.

## What you still need to wire up server-side

The opt-in form currently opens `wa.me/<number>` with a pre-filled message. For Meta's audit trail you should also POST the consent to your CRM/DB **before** the redirect:

```ts
// in components/WhatsAppOptIn.tsx, inside handleSubmit:
await fetch('/api/consent', {
  method: 'POST',
  body: JSON.stringify({
    name, phone,
    consentTransactional: consentTx,
    consentMarketing: consentMk,
    timestamp: new Date().toISOString(),
    source: 'website-opt-in-form',
    consentText: '...exact text shown to user...',
  }),
});
```

Store at minimum: name, phone, consent type, timestamp, IP, the *exact consent text shown*, and channel. This is the record you'll show Meta if a recipient ever complains.

## Stack

- Next.js 14 (App Router, static export)
- TypeScript
- Tailwind CSS
- Google Fonts: Playfair Display (display) + Inter (body), self-hosted via `next/font`
- `lucide-react` for icons

## File map

```
app/
  layout.tsx           # root layout, fonts, metadata
  page.tsx             # single-page composition
  globals.css          # tailwind + small component layer
  privacy-policy/page.tsx
  terms/page.tsx
  whatsapp-policy/page.tsx
components/
  Navbar.tsx           # sticky, scroll-aware, mobile menu
  Hero.tsx             # headline + CSS-only stylized plate
  About.tsx            # story + 3 pillars
  Menu.tsx             # 7-day rotation list
  Process.tsx          # 3-step ordering flow (dark section)
  WhatsAppOptIn.tsx    # the compliant opt-in form
  Contact.tsx          # address, hours, email
  Footer.tsx           # links + business profile info
  LegalShell.tsx       # shared layout for legal pages
```
