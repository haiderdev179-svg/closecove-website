"use client";

import React from "react";
import { FadeIn } from "./FadeIn";
import { BillingToggle, AnimatedNumber, Reveal, RevealInline, useBilling, yearlyMonthly, yearlyTotal, money } from "./BillingToggle";
import { Check, ArrowRight } from "lucide-react";
import { SetupPrice } from "./HolidayOffer";

interface PricingProps {
  onSelectTier?: (tier: "starter" | "growth") => void;
}

export function Pricing({ onSelectTier }: PricingProps) {
  const billing = useBilling();
  const setSpotlightPosition = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    event.currentTarget.style.setProperty("--x", `${x}%`);
    event.currentTarget.style.setProperty("--y", `${y}%`);
  };

  const handleSelect = (tier: "starter" | "growth") => {
    if (onSelectTier) {
      onSelectTier(tier);
    }
    const formElement = document.getElementById("inquire");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="pricing"
      className="py-24 md:py-32 px-6 border-t border-zinc-200/60 dark:border-transparent bg-gradient-to-b from-[#EAF2F6] to-[#F2F7FA] dark:from-[#0f0f24] dark:to-[#0f0f24]"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-xs uppercase tracking-widest text-zinc-500 dark:text-white/35 font-semibold mb-3">
            04 / Transparent Investment
          </div>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white mb-4">
              Straightforward pricing.
              <br />
              <span className="text-zinc-500 dark:text-white/45 font-normal">
                No surprises or hidden retainers.
              </span>
            </h2>
            <p className="text-zinc-600 dark:text-white/50 text-base sm:text-lg">
              Local business owners shouldn't have to jump on high-pressure sales
              calls just to see a price tag.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mb-10 flex justify-center">
            <BillingToggle tone="light" />
          </div>
        </FadeIn>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Starter Tier */}
          <FadeIn delay={100} className="h-full">
            <div
              className="card-interactive h-full rounded-2xl bg-white dark:bg-[#1a1a3a] border border-zinc-200/80 dark:border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between shadow-sm dark:shadow-none ring-1 ring-zinc-200/50 dark:ring-transparent"
              onMouseMove={setSpotlightPosition}
            >
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-white/40 mb-2">
                  Starter Tier
                </div>
                <h3 className="text-2xl font-bold text-zinc-950 dark:text-white mb-3 tracking-tight">
                  Lead Capture & Booking
                </h3>
                <p className="text-sm text-zinc-600 dark:text-white/50 mb-4 leading-relaxed">
                  Ideal for local businesses
                  aiming to never lose a missed phone call again.
                </p>

                <div className="mb-6 p-4 rounded-xl bg-zinc-50/80 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/[0.08]">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-zinc-950 dark:text-white tracking-tight">
                      <SetupPrice base={300} />
                    </span>
                    <span className="text-sm text-zinc-500 dark:text-white/40">one-time setup</span>
                  </div>
                  <div className="text-sm text-zinc-800 dark:text-white/60 mt-1 flex flex-wrap items-baseline gap-x-0 gap-y-1">
                    <RevealInline show={billing === "yearly"}><span className="mr-1.5 rounded-md bg-red-500/10 px-1.5 py-0.5 text-[13px] font-semibold text-red-600 line-through decoration-2 dark:bg-red-500/15 dark:text-red-400" title="Original monthly price">$150</span></RevealInline>
                    <span className="mr-1.5 font-semibold text-zinc-950 dark:text-white">+$<AnimatedNumber value={billing === "yearly" ? yearlyMonthly(150) : 150} /></span>
                    <span className="text-zinc-500 dark:text-white/40">/ month hosting & maintenance</span>
                  </div>
                  <Reveal show={billing === "yearly"}>
                    <div className="pt-1 text-xs text-zinc-500 dark:text-white/40">Billed yearly: {money(yearlyTotal(150))} a year</div>
                  </Reveal>
                </div>

                <div className="text-xs text-zinc-500 dark:text-white/40 mb-6 leading-relaxed">
                  Your first month is free. No genuine booking request within 30 days of launch? We refund the setup fee you paid, up to $300. <a href="/terms" className="underline underline-offset-2">Conditions apply</a>. No contract, cancel anytime.<Reveal show={billing === "yearly"}>
                    <span className="block pt-2">Yearly is paid upfront for 12 months, and if you cancel we refund the months you did not use.</span>
                  </Reveal>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="text-xs uppercase tracking-wider text-zinc-500 dark:text-white/40 font-medium">
                    What is included:
                  </div>
                  {[
                    "Missed-call text-back within 60 seconds",
                    "Website booking chat agent",
                    "Google Calendar sync",
                    "Up to 300 conversations per month",
                    "Instant SMS and email alerts",
                    "Owner dashboard",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-white/55"
                    >
                      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleSelect("starter")}
                className="btn-secondary w-full py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 group cursor-pointer shadow-sm hover:shadow-accent-glow"
              >
                <span>Select Starter Plan</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </FadeIn>

          {/* Growth Tier (Recommended) */}
          <FadeIn delay={200} className="h-full">
            <div
              className="card-interactive h-full rounded-2xl bg-white dark:bg-[#1c1c42] border border-transparent p-6 sm:p-7 flex flex-col justify-between relative shadow-md dark:shadow-none hover:shadow-xl hover:shadow-accent-glow hover:-translate-y-1 transition-all duration-300 ease-out ring-1 ring-zinc-200/50 dark:ring-transparent"
              onMouseMove={setSpotlightPosition}
            >
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-accent mb-2 font-semibold">
                  Growth Tier
                </div>
                <h3 className="text-2xl font-bold text-zinc-950 dark:text-white mb-3 tracking-tight">
                  Growth & Retention
                </h3>
                <p className="text-sm text-zinc-600 dark:text-white/50 mb-4 leading-relaxed">
                  For retention and win-back
                </p>

                <div className="mb-6 p-4 rounded-xl bg-orange-50/60 dark:bg-accent/10 border border-orange-100/80 dark:border-accent/20">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-zinc-950 dark:text-white tracking-tight">
                      <SetupPrice base={650} />
                    </span>
                    <span className="text-sm text-zinc-500 dark:text-white/40">one-time setup</span>
                  </div>
                  <div className="text-sm text-zinc-800 dark:text-white/60 mt-1 flex flex-wrap items-baseline gap-x-0 gap-y-1">
                    <RevealInline show={billing === "yearly"}><span className="mr-1.5 rounded-md bg-red-500/10 px-1.5 py-0.5 text-[13px] font-semibold text-red-600 line-through decoration-2 dark:bg-red-500/15 dark:text-red-400" title="Original monthly price">$250</span></RevealInline>
                    <span className="mr-1.5 font-semibold text-zinc-950 dark:text-white">+$<AnimatedNumber value={billing === "yearly" ? yearlyMonthly(250) : 250} /></span>
                    <span className="text-zinc-500 dark:text-white/40">/ month fully managed</span>
                  </div>
                  <Reveal show={billing === "yearly"}>
                    <div className="pt-1 text-xs text-zinc-500 dark:text-white/40">Billed yearly: {money(yearlyTotal(250))} a year</div>
                  </Reveal>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="text-xs uppercase tracking-wider text-zinc-500 dark:text-white/40 font-medium">
                    What is included:
                  </div>
                  {[
                    "Everything in Starter",
                    "Automated win-back and reminder workflows",
                    "Custom lead qualification and screening",
                    "Unlimited conversations",
                    "Monthly check-in call",
                    "Lead audit: we test how your business handles missed calls and show you the gaps",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-zinc-800 dark:text-white/55"
                    >
                      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleSelect("growth")}
                className="btn-accent w-full py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 group cursor-pointer shadow-sm hover:shadow-accent-glow"
              >
                <span>Select Growth Plan</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </FadeIn>
        </div>

        {/* Reassurance footnote */}
        <FadeIn delay={300}>
          <div className="text-center mt-12 text-sm text-zinc-500 dark:text-white/40">
            Need multi-location deployment or tailored custom integration?{" "}
            <a
              href="/#inquire"
              className="text-zinc-950 dark:text-white font-medium underline underline-offset-4 hover:text-accent transition-colors duration-300"
            >
              Submit an inquiry below
            </a>{" "}
            and we'll formulate a custom scope.
          </div>
        </FadeIn>
      </div>
    </section>
  );
}