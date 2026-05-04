import LegalShell from "@/components/LegalShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — OneDishMealCo",
  description:
    "Terms governing your use of OneDishMealCo's website, ordering service, and WhatsApp Business communications.",
};

export default function Terms() {
  return (
    <LegalShell title="Terms of Service" updated="May 4, 2026">
      <p>
        These Terms govern your use of the OneDishMealCo website
        (onedishmealco.com), our ordering service, and our communications with
        you over WhatsApp. By placing an order or messaging us, you agree to
        these Terms.
      </p>

      <h2>1. The service</h2>
      <p>
        OneDishMealCo prepares and delivers a single home-style dish each day
        within our serviceable delivery zone in Bangalore. The day&apos;s dish,
        availability, and price are stated on the website and confirmed at the
        time of ordering.
      </p>

      <h2>2. Orders</h2>
      <ul>
        <li>
          Orders are placed via WhatsApp. Your order is confirmed once we send a
          confirmation message with the total and ETA.
        </li>
        <li>Daily orders close at 6:30 PM. Orders after that may be deferred to the next day.</li>
        <li>
          We may refuse or cancel an order if the dish has sold out, the address
          is outside our delivery zone, or we suspect fraudulent activity. In
          such cases, any payment made will be refunded in full.
        </li>
      </ul>

      <h2>3. Pricing & payment</h2>
      <ul>
        <li>Prices are inclusive of applicable taxes and stated at the time of order.</li>
        <li>
          Payment is collected via UPI, card, or other supported methods at the
          time of order confirmation, or at delivery for cash-on-delivery.
        </li>
        <li>We do not store full card details. Payments are processed by our payment partner.</li>
      </ul>

      <h2>4. Delivery</h2>
      <p>
        We deliver within a 7 km radius of our kitchen. Estimated time is 45
        minutes from order confirmation; actual time may vary with traffic and
        weather. If delivery is significantly delayed (over 30 minutes past the
        ETA), contact us — we&apos;ll make it right.
      </p>

      <h2>5. Refunds & food quality</h2>
      <p>
        We care about every plate we send. If something is wrong with your
        order — wrong item, missing item, or quality issue — message us within
        2 hours of delivery with a photo, and we will refund or replace the
        item. We don&apos;t accept refund requests for taste preference alone,
        since the dish description is published in advance.
      </p>

      <h2>6. WhatsApp communications</h2>
      <p>
        When you message us or opt in to receive messages from us, you
        understand that:
      </p>
      <ul>
        <li>
          We use the WhatsApp Business Platform and follow{" "}
          <a
            href="https://www.whatsapp.com/legal/business-policy/"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp&apos;s Business Messaging Policy
          </a>{" "}
          and{" "}
          <a
            href="https://www.whatsapp.com/legal/commerce-policy/"
            target="_blank"
            rel="noreferrer"
          >
            Commerce Policy
          </a>
          .
        </li>
        <li>
          <strong>Transactional messages</strong> (order confirmation, delivery
          updates, receipts) are sent only after you place an order or
          explicitly opt in.
        </li>
        <li>
          <strong>Marketing messages</strong> (such as the optional
          today&apos;s-dish nudge) are sent only if you opt in to marketing
          specifically. Frequency is capped at one message per day.
        </li>
        <li>
          You can opt out at any time by replying <code>STOP</code>. We process
          opt-outs within 24 hours and will not message you again on that
          channel until you opt in afresh.
        </li>
        <li>Standard WhatsApp messaging rates from your carrier may apply.</li>
        <li>We do not send unsolicited promotional messages.</li>
      </ul>

      <h2>7. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Place fraudulent orders or use stolen payment instruments.</li>
        <li>Abuse our staff or delivery partners.</li>
        <li>Resell our food or use it for commercial catering without written agreement.</li>
        <li>Spam our WhatsApp number or attempt to disrupt our messaging service.</li>
      </ul>
      <p>
        We may suspend or block customers who violate these rules. Repeated or
        severe violations may be reported to law enforcement.
      </p>

      <h2>8. Intellectual property</h2>
      <p>
        The OneDishMealCo name, logo, photography, recipes (where original), and
        website content belong to OneDishMealCo Pvt. Ltd. You may not reproduce
        them commercially without our written permission.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        We aim for quality but cannot guarantee that the service will be
        uninterrupted or error-free. To the extent permitted by law, our total
        liability for any claim arising from an order is limited to the amount
        you paid for that order. Nothing in these Terms limits liability for
        gross negligence, willful misconduct, or any liability that cannot be
        excluded under applicable law (including for food safety).
      </p>

      <h2>10. Allergen notice</h2>
      <p>
        Our kitchen handles dairy, gluten, peanuts, tree nuts, and other common
        allergens. Cross-contamination is possible. If you have a serious
        allergy, please tell us before ordering — we&apos;ll be honest about
        what we can and can&apos;t safely prepare for you.
      </p>

      <h2>11. Governing law</h2>
      <p>
        These Terms are governed by the laws of India. Disputes are subject to
        the exclusive jurisdiction of courts in Bangalore, Karnataka.
      </p>

      <h2>12. Changes</h2>
      <p>
        We may update these Terms from time to time. The &ldquo;Last
        updated&rdquo; date at the top reflects the most recent change.
        Continuing to use the service after changes means you accept the updated
        Terms.
      </p>

      <h2>13. Contact</h2>
      <p>
        OneDishMealCo Pvt. Ltd.
        <br />
        12, Ground Floor, Indira Nagar 100ft Road, Bangalore — 560038, India
        <br />
        Email: <a href="mailto:hello@onedishmealco.com">hello@onedishmealco.com</a>
      </p>
    </LegalShell>
  );
}
