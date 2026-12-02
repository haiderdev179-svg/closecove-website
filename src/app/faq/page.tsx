"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LegalPage } from "@/components/LegalPage";
import { useState } from "react";

const faqs = [
  {
    question: "How long does setup take?",
    answer:
      "Starter typically takes 5–7 business days. Growth typically takes 8–10 business days, since it includes additional automation logic that needs more testing. Exact timelines are confirmed once we understand your specific setup.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Monthly service is billed month-to-month with no long-term contract. If you choose yearly, you pay for 12 months upfront, and if you cancel we refund the months you did not use.",
  },
  {
    question: "Is there a yearly discount?",
    answer:
      "Yes. Pay yearly and the monthly fee is 20% lower: Starter is $120 a month ($1,440 a year) instead of $150, and Growth is $200 a month ($2,400 a year) instead of $250. The one-time setup fee stays the same, and your first month of Starter service is still free. Use the Monthly / Yearly toggle on the Pricing section to see the prices.",
  },
  {
    question: "Is the setup fee refundable?",
    answer:
      "For Starter, yes, under certain conditions. If there's no genuine booking request within 30 days of launch, we refund the setup fee you paid, up to $300. Requests from missed callers or website chat count. Text replies alone, spam, wrong numbers and tests don't. Email hello@closecove.com within 7 days after the 30 days end, and we'll pay within 14 days of receiving it. You lose this refund if you turn off call forwarding, remove the website chat or cancel during those 30 days. For other refunds, such as a delayed launch, see our Terms.",
  },
  {
    question:
      "What if I want to cancel after paying the deposit, before it's finished?",
    answer:
      "You won't owe anything further. The deposit is non-refundable once building has started, except as our Terms describe for a delayed launch or the setup fee refund.",
  },
  {
    question: "Will this sound robotic to my customers?",
    answer:
      "It's built to respond in plain, natural language rather than scripted replies — you can test this yourself on our live demo.",
  },
  {
    question: "What if the AI gives a wrong answer?",
    answer:
      "The system is built to stay within your actual business information (hours, pricing, services). If a question falls outside what it knows, it says so and offers to have a person follow up, rather than guessing.",
  },
  {
    question: "Do I need a new phone number?",
    answer:
      "Not necessarily — in most cases we can route the system through your existing number. We'll confirm the right approach once we understand your current phone setup.",
  },
  {
    question: "Is my customer data safe?",
    answer:
      "The system only uses the data needed to provide the service, and we do not sell or share your customer data. Once you engage our services, we'll walk you through exactly which providers process data and what's stored.",
  },
  {
    question: "What happens if something breaks?",
    answer:
      "Monitoring and fixing issues is included as part of your monthly service, not billed separately.",
  },
  {
    question: "How do I reach you if something goes wrong?",
    answer:
      "You can reach me directly by email at hello@closecove.com. I aim to respond to urgent issues the same business day. I'm a small, hands-on operation rather than a large call center — you're reaching someone who knows your system directly.",
  },
  {
    question:
      "Can you build something custom, outside the Starter and Growth packages?",
    answer:
      "Possibly. Share what you need and we'll follow up on whether it's feasible and what it would cost, rather than quoting on the spot.",
  },
  {
    question: "How much does this cost?",
    answer:
      "See our Pricing page for current Starter and Growth rates. If your needs don't fit either package exactly, reach out and we'll figure out what makes sense.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <LegalPage>
      <div className="space-y-8 text-zinc-700 dark:text-white/55">
        <header className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Frequently Asked Questions
          </h1>
        </header>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="group rounded-2xl border border-zinc-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.03] shadow-sm dark:shadow-none"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full cursor-pointer list-none p-5 md:p-6 text-left text-lg font-semibold text-zinc-900 dark:text-white/90 flex items-center justify-between gap-4"
                >
                  <span>{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0, opacity: isOpen ? 1 : 0.7 }}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }
                    }
                    className="text-zinc-500 dark:text-white/40"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={shouldReduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={
                        shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: "easeOut" }
                      }
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 text-base leading-7 text-zinc-700 dark:text-white/55 bg-zinc-50 dark:bg-white/[0.02] rounded-b-2xl mx-0 -mb-0 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </LegalPage>
  );
}
