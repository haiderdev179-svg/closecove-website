import { LegalPage } from "@/components/LegalPage";

export default function TermsPage() {
  return (
    <LegalPage>
      <article className="space-y-6 text-zinc-700 dark:text-white/55 [&_h1]:text-4xl [&_h1]:md:text-5xl [&_h1]:font-bold [&_h1]:tracking-tight [&_h1]:text-zinc-950 dark:[&_h1]:text-white [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:md:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-zinc-900 dark:[&_h2]:text-white/90 [&_p]:m-0 [&_p]:text-base [&_p]:leading-7 [&_ul]:m-0 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_li]:text-base [&_li]:leading-7 [&_li]:text-zinc-700 dark:[&_li]:text-white/55 [&_strong]:font-semibold [&_strong]:text-zinc-950 dark:[&_strong]:text-white [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4">
        <h1>Terms &amp; Conditions</h1>

        <p>
          <strong>Effective Date:</strong> December 2, 2026
        </p>

        <p>
          These terms govern the use of closecove.com and any services engaged
          through CloseCove (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;). By
          submitting an inquiry or engaging our services, you agree to the terms
          below.
        </p>

        <h2>Our Services</h2>

        <p>
          CloseCove builds AI-powered lead-response and automation systems for
          local businesses, offered under two current packages — Starter and Growth
          — as described on our Pricing page. Specific features, pricing, and
          scope for your business will be confirmed in writing (a proposal or
          agreement) before any work begins.
        </p>

        <h2>The Live Demo</h2>

        <p>
          The interactive demo on this site showcases CloseCove&apos;s real
          missed-call text-back and booking system. It is connected to live SMS
          and calendar integrations to demonstrate how the system works. A client
          system is custom-built with your real business information, phone number,
          and branding.
        </p>

        <h2>Pricing &amp; Payment</h2>

        <ul>
          <li>
            Current pricing is listed on our Pricing page and may change; any
            engagement will use the pricing confirmed in your proposal at the
            time of agreement.
          </li>
          <li>
            <strong>Starter payments:</strong> $150 before setup starts and $150 at launch. Growth payments are confirmed in your agreement.
          </li>
          <li>
            <strong>Holiday offer:</strong> agree to start by December 31, 2026 (US Eastern Time) and $100 comes off the one-time setup fee. Starter setup is then $200, paid as $100 before setup starts and $100 at launch, and Growth setup is $550. Under the delayed launch and deposit terms below, the first payment is then $100.
          </li>
          <li>
            <strong>Monthly fees:</strong> they begin once your system is live. Starter&apos;s first month after launch is free.
          </li>
          <li>
            <strong>Yearly option:</strong> instead of paying monthly, you can pay for 12 months upfront and get 20% off the monthly fee. Starter is $120 a month ($1,440 a year) and Growth is $200 a month ($2,400 a year). The setup fee stays the same. The year is paid after your free first month. If you cancel, we refund the full months you paid for but will not use.
          </li>
          <li>
            <strong>Delayed launch (Starter):</strong> if we can&apos;t launch within 30 days after receiving your first $150, for reasons you didn&apos;t cause, either side may cancel in writing and we refund that $150.
          </li>
          <li>
            <strong>Deposit:</strong> otherwise, it is non-refundable once building has started, except under the setup fee refund below. You owe nothing further if you cancel before launch.
          </li>
          <li>
            <strong>Setup fee refund (Starter):</strong> we refund the setup fee you paid, up to $300, if there&apos;s no genuine booking request within 30 days of launch. Requests from missed callers or website chat count. Text replies alone, spam, wrong numbers and tests don&apos;t. Email hello@closecove.com within 7 days after the 30 days end, and we&apos;ll pay within 14 days of receiving it. You lose the refund if you turn off call forwarding, remove the website chat or cancel during those 30 days.
          </li>
        </ul>

        <h2>Cancellation</h2>

        <p>
          Monthly service is billed month-to-month with no long-term contract. You
          may cancel at any time; cancellation stops future monthly billing but
          does not refund amounts already paid for periods already rendered. If
          you chose the yearly option, we refund the full months you paid for but
          will not use.
        </p>

        <h2>Custom Requests</h2>

        <p>
          Requests outside our standard packages are evaluated individually and
          quoted separately — they are not included in Starter or Growth pricing
          unless explicitly agreed in writing.
        </p>

        <h2>Support Scope</h2>

        <p>
          Monthly service includes hosting, monitoring, and fixing issues with your
          system as described in your package. We aim to respond to urgent issues
          the same business day but do not guarantee 24/7 availability.
        </p>

        <h2>Limitation of Liability</h2>

        <p>
          CloseCove provides these services on an &quot;as available&quot; basis.
          While we work to ensure systems function reliably, we are not liable for
          indirect losses arising from system downtime, missed leads, or
          third-party service outages (e.g., issues originating from SMS, calendar,
          or AI providers we integrate with) beyond correcting the issue as soon
          as reasonably possible.
        </p>

        <h2>Changes to These Terms</h2>

        <p>
          We may update these terms as our services evolve. Continued use of our
          services after an update constitutes acceptance of the revised terms.
        </p>

        <h2>Contact</h2>

        <p>
          Questions about these terms can be sent to hello@closecove.com.
        </p>
      </article>
    </LegalPage>
  );
}