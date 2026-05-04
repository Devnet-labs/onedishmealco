import LegalShell from "@/components/LegalShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WhatsApp Messaging Policy — OneDishMealCo",
  description:
    "How OneDishMealCo uses WhatsApp Business Platform: opt-in process, message categories, frequency, and how to opt out.",
};

export default function WhatsAppPolicy() {
  return (
    <LegalShell title="WhatsApp Messaging Policy" updated="May 4, 2026">
      <p>
        This page describes exactly how we use WhatsApp to communicate with
        you. We follow{" "}
        <a
          href="https://www.whatsapp.com/legal/business-policy/"
          target="_blank"
          rel="noreferrer"
        >
          Meta&apos;s WhatsApp Business Messaging Policy
        </a>{" "}
        and the{" "}
        <a
          href="https://www.whatsapp.com/legal/commerce-policy/"
          target="_blank"
          rel="noreferrer"
        >
          Commerce Policy
        </a>
        . If anything here conflicts with those, those policies prevail.
      </p>

      <h2>1. How we get your consent (opt-in)</h2>
      <p>
        We collect explicit, affirmative consent before sending you any
        WhatsApp message. We collect consent through any of:
      </p>
      <ul>
        <li>
          The opt-in form on this website, where you tick a clearly-labeled
          checkbox stating exactly what you&apos;ll receive.
        </li>
        <li>
          A reply you send to us on WhatsApp confirming you want to receive
          messages of a specific type.
        </li>
        <li>
          A signed paper form at our kitchen, where the consent text is printed
          and you tick the relevant box.
        </li>
      </ul>
      <p>
        For each opt-in we record: <strong>your name</strong>, the{" "}
        <strong>WhatsApp number</strong> you opted in with, the{" "}
        <strong>category of messages</strong> you agreed to, the{" "}
        <strong>date and time</strong> of consent, and the{" "}
        <strong>channel</strong> on which it was given. This record is kept as
        long as the consent is active and for 2 years after withdrawal as proof
        of compliance.
      </p>

      <h2>2. Message categories we send</h2>
      <h3>Transactional (utility)</h3>
      <ul>
        <li>Order confirmation with item, quantity, and total.</li>
        <li>Delivery ETA and rider details.</li>
        <li>Payment receipts.</li>
        <li>Order issues, refunds, or replacements.</li>
      </ul>
      <p>
        Sent only after you place an order or explicitly opt in to
        order-related messages. Frequency: tied to your order — typically 2 to
        4 messages per order.
      </p>

      <h3>Marketing (today&apos;s-dish nudge)</h3>
      <ul>
        <li>One short message per day announcing the day&apos;s dish.</li>
      </ul>
      <p>
        Sent <strong>only if you separately opt in to marketing</strong> via
        the dedicated checkbox. Capped at one message per calendar day, sent
        between 10 AM and 12 noon IST.
      </p>

      <h3>Service (support replies)</h3>
      <p>
        If you message us first with a question, we reply within the 24-hour
        WhatsApp customer-service window. Outside that window, we will only
        contact you using a pre-approved WhatsApp template that matches your
        consent category.
      </p>

      <h2>3. Messages we do not send</h2>
      <ul>
        <li>Promotional content for products other than our own meals.</li>
        <li>Messages on behalf of other businesses.</li>
        <li>Bulk broadcasts to lists we did not collect consent for.</li>
        <li>Messages outside the categories you opted in to.</li>
      </ul>

      <h2>4. How to opt out</h2>
      <ul>
        <li>
          Reply <code>STOP</code> to any of our WhatsApp messages. This stops
          all marketing messages immediately. Transactional messages for
          existing in-flight orders may still be sent so we can complete
          delivery.
        </li>
        <li>
          To stop transactional messages too, reply <code>STOP ALL</code>, or
          email{" "}
          <a href="mailto:privacy@onedishmealco.com">
            privacy@onedishmealco.com
          </a>
          . Note: this also means we cannot continue to take your orders over
          WhatsApp.
        </li>
        <li>
          Opt-outs are processed within 24 hours and logged with the date and
          time.
        </li>
      </ul>

      <h2>5. Phone number handling</h2>
      <ul>
        <li>
          Your WhatsApp number is used only to communicate with you about your
          orders and (if opted in) the day&apos;s dish.
        </li>
        <li>
          We do <strong>not</strong> sell, rent, share, or transfer your number
          to advertisers, marketers, or unrelated third parties.
        </li>
        <li>
          We may share your number with our WhatsApp Business Solution Provider
          (BSP), payment processor, and delivery partner — only as needed to
          fulfill your order.
        </li>
      </ul>

      <h2>6. Compliance with WhatsApp&apos;s Commerce Policy</h2>
      <p>
        We sell only food prepared in our own licensed kitchen. We do not use
        WhatsApp to advertise or transact in any of the prohibited categories
        (alcohol, tobacco, drugs, weapons, animals, adult products, gambling,
        etc.). Our FSSAI license number is displayed at our kitchen and on
        request.
      </p>

      <h2>7. Reporting concerns</h2>
      <p>
        If you receive a message from us you didn&apos;t expect or believe is
        out of policy, email{" "}
        <a href="mailto:privacy@onedishmealco.com">
          privacy@onedishmealco.com
        </a>
        . We investigate every report and respond within 7 days.
      </p>
    </LegalShell>
  );
}
