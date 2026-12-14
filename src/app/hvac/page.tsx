"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { FadeIn } from "@/components/FadeIn";
import { HolidayBanner, SetupPrice, useSetupFee } from "@/components/HolidayOffer";
import { BillingToggle, AnimatedNumber, Reveal, useBilling, yearlyMonthly, yearlyTotal, money } from "@/components/BillingToggle";
import {
  Phone,
  PhoneOff,
  MessageSquare,
  CalendarCheck,
  Check,
  Shield,
  Bell,
  CheckCircle2,
  Loader2,
  ArrowRight,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════
   US TIMEZONE OPTIONS (IANA)
   ═══════════════════════════════════════════════════════════════ */
const US_TIMEZONES = [
  { value: "America/New_York", label: "Eastern Time" },
  { value: "America/Chicago", label: "Central Time" },
  { value: "America/Denver", label: "Mountain Time" },
  { value: "America/Los_Angeles", label: "Pacific Time" },
  { value: "America/Phoenix", label: "Arizona (no DST)" },
  { value: "America/Anchorage", label: "Alaska Time" },
  { value: "Pacific/Honolulu", label: "Hawaii Time" },
];

/* ═══════════════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════════════ */
export default function HVACPage() {
  return (
    <main className="min-h-screen bg-[#EAF2F6] text-[#10222F] overflow-x-hidden" style={{ lineHeight: 1.55 }}>
      <FunnelNavbar />
      <div className="max-w-[1120px] mx-auto px-6 pt-5">
        <HolidayBanner />
      </div>
      <HeroSection />
      <HowItWorksSection />
      <HandoffSection />
      <PricingSection />
      <FounderSection />
      <FunnelFooter />
    </main>
  );
}

/* ═══════════════════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════════════════ */
function FunnelNavbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#EAF2F6]/80 border-b border-[#10222F]/5">
      <div className="max-w-[1120px] mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="no-underline">
          <Image
            src="/images/closecove-logo-hvac.png"
            alt="CloseCove"
            width={180}
            height={40}
            className="h-9 w-auto"
          />
        </Link>
        <a
          href="#book"
          className="inline-block bg-[#10222F] text-[#EAF2F6] px-[18px] py-2.5 rounded-full font-medium text-[15px] no-underline transition-transform duration-150 ease-in-out hover:-translate-y-0.5"
        >
          Request a call
        </a>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HERO — Headline + Phone Demo + Phone Mockup
   ═══════════════════════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="py-10 md:py-16">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-wrap gap-14 items-center">
        {/* Left — Copy */}
        <div className="flex-[1_1_460px]">
          <FadeIn>
            <h1 className="text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.04] tracking-[-0.02em] mb-5">
              Stop losing tune-ups and install quotes after 4&nbsp;p.m.
            </h1>
          </FadeIn>

          <FadeIn delay={100}>
            <p className="text-[19px] text-[#3B5565] mb-7 max-w-[520px]">
              When your office is closed or your techs are out on jobs,
              CloseCove texts the caller back within 60 seconds and books
              the appointment.
            </p>
          </FadeIn>

          {/* Phone demo box */}
          <FadeIn delay={200}>
            <div className="flex items-center gap-4 bg-white border border-[#C3D8E3] rounded-[18px] px-5 py-4 max-w-[480px] mb-6">
              {/* Pulsing phone icon */}
              <div className="relative w-[52px] h-[52px] flex-none">
                <span className="absolute inset-0 rounded-full bg-[#F26A21] animate-ping opacity-30" />
                <span className="absolute inset-0 rounded-full bg-[#F26A21] animate-ping opacity-20" style={{ animationDelay: "0.7s" }} />
                <span className="absolute inset-0 rounded-full bg-[#F26A21] animate-ping opacity-10" style={{ animationDelay: "1.4s" }} />
                <div className="absolute inset-0 rounded-full bg-[#F26A21] flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <div className="text-sm text-[#3B5565]">Try it yourself</div>
                <a href="tel:+18889950954" className="font-extrabold text-[28px] text-[#10222F] no-underline tracking-tight">
                  +1 (888) 995-0954
                </a>
                <div className="text-sm text-[#3B5565]">
                  Call, let it ring, and a text arrives within 60 seconds.
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#book"
                className="inline-block bg-[#F26A21] text-[#10222F] px-7 py-4 rounded-full font-medium text-[17px] no-underline transition-transform duration-150 ease-in-out hover:-translate-y-0.5"
              >
                Request a 15-minute call
              </a>
              <span className="text-[15px] text-[#3B5565]">
                No contract. First month free.
              </span>
            </div>
          </FadeIn>
        </div>

        {/* Right — Phone Mockup (static preview, links to demo) */}
        <FadeIn delay={200} className="flex-[1_1_340px] flex justify-center relative">
          <PhoneMockup />
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PHONE MOCKUP — Collects details: issue, day, name, address, email
   ═══════════════════════════════════════════════════════════════ */
function PhoneMockup() {
  const bv: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 1.2 + 0.3, duration: 0.5, ease: [0, 0, 0.2, 1] },
    }),
  };

  return (
    <div className="relative">
      <p className="text-[11px] uppercase tracking-[1.5px] text-[#3B5565] font-medium text-center mb-3">
        Sample conversation. Names and details are made up.
      </p>
      <div className="absolute w-[420px] h-[420px] rounded-full bg-[#FFD7BD] top-[90px] left-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative w-[340px] bg-[#10222F] rounded-[42px] p-3 shadow-2xl shadow-black/20">
        <div className="bg-white rounded-[32px] px-4 pt-4 pb-4 flex flex-col gap-[6px]">
          <p className="text-[12px] text-center text-[#5B7384] mb-0.5">Morgan Heating and Cooling</p>

          {/* Missed call */}
          <motion.div custom={0} variants={bv} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="bg-[#FDE8E8] rounded-[12px] px-3 py-1.5 flex items-center gap-2.5 text-[13px]">
            <PhoneOff className="w-5 h-5 text-[#B3261E] flex-none" />
            <div>
              <p className="font-semibold text-[#7A1A14] text-[13px]">Missed call</p>
              <p className="text-[10px] text-[#7A1A14]/60">6:42 p.m.</p>
            </div>
          </motion.div>

          <Bot i={1} v={bv}>Hi! Sorry we missed you. Is this for a repair, tune-up, or new system?</Bot>
          <Cust i={2} v={bv}>Furnace won&apos;t turn on</Cust>
          <Bot i={3} v={bv}>What day works best for a tech visit?</Bot>
          <Cust i={4} v={bv}>Tomorrow morning if possible</Cust>
          <Bot i={5} v={bv}>8:30 a.m. is open. Can I get your name and address?</Bot>
          <Cust i={6} v={bv}>Mike Davis, 412 Oak Hill Dr</Cust>
          <Bot i={7} v={bv}>And your email for the confirmation?</Bot>
          <Cust i={8} v={bv}>mike@email.com</Cust>

          {/* Booked */}
          <motion.div custom={9} variants={bv} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="bg-[#E4F4E8] border border-[#9BD0A8] rounded-[12px] px-3 py-1.5 flex items-center gap-2.5 text-[13px]">
            <div className="w-5 h-5 rounded-full bg-[#1E7B3A] flex items-center justify-center flex-none">
              <Check className="w-3 h-3 text-white" strokeWidth={3} />
            </div>
            <div>
              <p className="font-semibold text-[#12461F] text-[13px]">Requested: tomorrow, 8:30 a.m.</p>
              <p className="text-[10px] text-[#12461F]/60">Confirmation sent to mike@email.com</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Bot({ children, i, v }: { children: React.ReactNode; i: number; v: Variants }) {
  return (
    <motion.div custom={i} variants={v} initial="hidden" whileInView="visible" viewport={{ once: true }}
      className="bg-[#E3EEF4] rounded-xl rounded-bl-sm px-3 py-1.5 text-[13px] leading-[1.4] text-[#10222F] max-w-[88%]">
      {children}
    </motion.div>
  );
}

function Cust({ children, i, v }: { children: React.ReactNode; i: number; v: Variants }) {
  return (
    <motion.div custom={i} variants={v} initial="hidden" whileInView="visible" viewport={{ once: true }}
      className="bg-[#10222F] text-white rounded-xl rounded-br-sm px-3 py-1.5 text-[13px] leading-[1.4] max-w-[75%] self-end">
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HOW IT WORKS — Vertical Timeline with mini mockups
   ═══════════════════════════════════════════════════════════════ */
function HowItWorksSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[600px] mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-10">
            <p className="text-[12px] font-medium tracking-[1.5px] text-[#F26A21] mb-2 uppercase">How it works</p>
            <h2 className="font-extrabold text-[clamp(28px,4vw,42px)] tracking-[-0.01em]">
              Three steps. No extra work for you.
            </h2>
          </div>
        </FadeIn>

        <div className="flex gap-0">
          {/* Timeline dots + lines */}
          <div className="flex flex-col items-center w-[56px] flex-shrink-0">
            {/* Step 1 dot */}
            <FadeIn>
              <div className="w-[48px] h-[48px] rounded-full bg-[#D92D20] flex items-center justify-center shadow-[0_0_0_6px_rgba(217,45,32,0.15)]">
                <PhoneOff className="w-[22px] h-[22px] text-white" />
              </div>
            </FadeIn>
            <div className="w-[2px] flex-1 bg-gradient-to-b from-[#D92D20] to-[#F26A21] min-h-[40px]" />
            {/* Step 2 dot */}
            <FadeIn delay={120}>
              <div className="w-[48px] h-[48px] rounded-full bg-[#F26A21] flex items-center justify-center shadow-[0_0_0_6px_rgba(242,106,33,0.15)]">
                <MessageSquare className="w-[22px] h-[22px] text-white" />
              </div>
            </FadeIn>
            <div className="w-[2px] flex-1 bg-gradient-to-b from-[#F26A21] to-[#1E7B3A] min-h-[40px]" />
            {/* Step 3 dot */}
            <FadeIn delay={240}>
              <div className="w-[48px] h-[48px] rounded-full bg-[#1E7B3A] flex items-center justify-center shadow-[0_0_0_6px_rgba(30,123,58,0.15)]">
                <CalendarCheck className="w-[22px] h-[22px] text-white" />
              </div>
            </FadeIn>
          </div>

          {/* Cards */}
          <div className="flex-1 flex flex-col gap-0 pl-4">
            {/* Card 1: Missed call */}
            <FadeIn>
              <div className="bg-[#EAF2F6] rounded-[16px] p-5 mb-5 border border-[#C3D8E3]/50">
                <h3 className="font-bold text-[17px] mb-1">A customer calls. You&apos;re busy.</h3>
                <p className="text-[13px] text-[#3B5565] leading-relaxed mb-3">
                  On an install, in a crawl space, with another customer. Calls slip through.
                </p>
                <div className="bg-[#FDE8E8] rounded-lg px-3 py-2.5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#D92D20] flex items-center justify-center flex-none">
                    <PhoneOff className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-[#7F1D1D]">Missed call</p>
                    <p className="text-[11px] text-[#991B1B]">Unknown caller · Just now</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Card 2: Auto text */}
            <FadeIn delay={120}>
              <div className="bg-[#EAF2F6] rounded-[16px] p-5 mb-5 border border-[#C3D8E3]/50">
                <h3 className="font-bold text-[17px] mb-1">CloseCove texts them back within 60 seconds.</h3>
                <p className="text-[13px] text-[#3B5565] leading-relaxed mb-3">
                  Our AI sends a friendly text, collects details, and collects the booking request.
                </p>
                <div className="bg-white rounded-lg px-3 py-3 flex flex-col gap-1.5 border border-[#C3D8E3]/50">
                  <div className="flex justify-start">
                    <div className="bg-[#E3EEF4] rounded-lg rounded-bl-sm px-3 py-1.5 text-[11px] text-[#10222F] max-w-[80%]">
                      Hey! Sorry we missed your call. How can we help?
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-[#F26A21] rounded-lg rounded-br-sm px-3 py-1.5 text-[11px] text-white max-w-[75%]">
                      My AC stopped blowing cold air
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-[#E3EEF4] rounded-lg rounded-bl-sm px-3 py-1.5 text-[11px] text-[#10222F] max-w-[80%]">
                      Got it. What&apos;s a good time to send a tech?
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-[#F26A21] rounded-lg rounded-br-sm px-3 py-1.5 text-[11px] text-white max-w-[75%]">
                      Tomorrow morning works
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Card 3: Job booked */}
            <FadeIn delay={240}>
              <div className="bg-[#EAF2F6] rounded-[16px] p-5 border border-[#C3D8E3]/50">
                <h3 className="font-bold text-[17px] mb-1">You get an alert with the request.</h3>
                <p className="text-[13px] text-[#3B5565] leading-relaxed mb-3">
                  Name, number, issue, preferred time — all waiting for you when you&apos;re free.
                </p>
                <div className="bg-[#E4F4E8] rounded-lg px-3 py-2.5 flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#1E7B3A] flex items-center justify-center flex-none">
                    <CalendarCheck className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-[#14532D]">New booking request</p>
                    <p className="text-[11px] text-[#166534]">AC repair · Tomorrow 9 AM</p>
                  </div>
                </div>
                <div className="bg-[#F0FDF4] rounded-md px-3 py-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#1E7B3A] flex items-center justify-center flex-none">
                    <Bell className="w-3 h-3 text-white" />
                  </div>
                  <p className="text-[11px] text-[#166534]">SMS + email alert sent to you</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HANDOFF PROMISE
   ═══════════════════════════════════════════════════════════════ */
function HandoffSection() {
  return (
    <section className="py-[72px] bg-[#10222F]">
      <div className="max-w-[880px] mx-auto px-6">
        <FadeIn>
          <div className="flex items-start gap-5">
            <Shield className="w-10 h-10 text-[#F26A21] flex-none mt-1" />
            <p className="text-[clamp(26px,4vw,42px)] font-semibold leading-[1.2] tracking-[-0.01em] text-[#EAF2F6]">
              If it doesn&apos;t know the answer, it hands the conversation to
              you or your office.{" "}
              <span className="text-[#F26A21]">It never guesses.</span>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PRICING — Polished card
   ═══════════════════════════════════════════════════════════════ */
function PricingSection() {
  const billing = useBilling();
  const checks = [
    "Automatic text-back within 60 seconds",
    "Smart conversation that collects booking requests for you to confirm",
    "Dashboard with missed calls and booking requests",
    "Instant alerts when a booking request comes in",
    "No contract — cancel anytime",
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-wrap gap-12 lg:gap-20 items-start">
        {/* Left */}
        <FadeIn className="flex-[1_1_320px] pt-4">
          <h2 className="font-extrabold text-[clamp(28px,4vw,42px)] tracking-[-0.01em] mb-4">
            Simple pricing
          </h2>
          <p className="text-[18px] text-[#3B5565] max-w-[440px] leading-relaxed">
            One short form, about 10 minutes. Starter is typically live in 5–7
            business days, depending on your information and texting approval.
          </p>
        </FadeIn>

        {/* Right — Dark premium card */}
        <FadeIn delay={150} className="flex-[1_1_380px]">
          <div className="bg-[#10222F] rounded-[24px] p-8 md:p-10 shadow-2xl shadow-black/20">
            {/* Split prices */}
            <div className="mb-6 flex justify-center">
              <BillingToggle />
            </div>
            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[1px] text-[#8FA8B8] mb-1">Setup</p>
                <p className="font-extrabold text-[42px] leading-none tracking-tight text-white"><SetupPrice base={300} tone="dark" /></p>
              </div>
              <div className="w-px bg-[#3B5565] self-stretch mx-4" />
              <div>
                <p className="text-[11px] uppercase tracking-[1px] text-[#8FA8B8] mb-1">Monthly</p>
                <p className="font-extrabold text-[42px] leading-none tracking-tight text-white">$<AnimatedNumber value={billing === "yearly" ? yearlyMonthly(150) : 150} /></p>
                <Reveal show={billing === "yearly"}>
                  <p className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12px] text-[#8FA8B8]">
                    <span className="rounded-md bg-red-500/15 px-1.5 py-0.5 text-[12px] font-semibold text-red-400 line-through decoration-2" title="Original monthly price">$150</span> /mo, billed yearly ({money(yearlyTotal(150))}/year)
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="text-[13px] text-[#8FA8B8] mb-6 pb-6 border-b border-[#3B5565]">
              Your first month is free. No genuine booking request within 30 days of launch? We refund the setup fee you paid, up to $300. <a href="/terms" className="underline underline-offset-2">Conditions apply</a>. No contract, cancel anytime.<Reveal show={billing === "yearly"}>
                <span className="block pt-2">Yearly is paid upfront for 12 months, and if you cancel we refund the months you did not use.</span>
              </Reveal>
            </div>

            {/* Feature list */}
            <div className="space-y-3 mb-8">
              {checks.map((txt) => (
                <div key={txt} className="flex gap-3 items-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" className="flex-none">
                    <path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#F26A21" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[14px] text-[#C3D8E3]">{txt}</span>
                </div>
              ))}
            </div>

            {/* 30-day guarantee */}
            <div className="flex items-center gap-2 mb-6 bg-[#1E7B3A]/15 rounded-xl px-4 py-3">
              <Shield className="w-5 h-5 text-[#4ADE80] flex-none" />
              <span className="text-[13px] text-[#4ADE80] font-medium">Setup fee refund if no genuine booking request in 30 days. Conditions apply.</span>
            </div>

            {/* CTA */}
            <a
              href="#book"
              className="block bg-[#F26A21] text-white text-center px-7 py-4 rounded-full font-semibold text-[17px] no-underline transition-transform duration-150 ease-in-out hover:-translate-y-0.5"
            >
              Get started
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TIME SLOTS for preferred time dropdown
   ═══════════════════════════════════════════════════════════════ */
const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
  "5:00 PM",
];

/* ═══════════════════════════════════════════════════════════════
   FOUNDER + BOOKING FORM
   ═══════════════════════════════════════════════════════════════ */
function FounderSection() {
  const billing = useBilling();
  const setupFee = useSetupFee(300);
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    phone: "",
    email: "",
    preferredDate: "",
    preferredTime: "",
    timezone: "",
    challenge: "",
    smsConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [detectedTz, setDetectedTz] = useState(false);

  /* Auto-detect visitor timezone on mount */
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      /* Only auto-fill if it's a recognized US timezone */
      if (tz && tz !== "UTC" && US_TIMEZONES.some((t) => t.value === tz)) {
        setFormData((prev) => ({ ...prev, timezone: tz }));
        setDetectedTz(true);
      }
    } catch {
      /* Detection failed — leave blank, user must pick */
    }
  }, []);

  /* Get tomorrow's date as min for date picker */
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          businessName: formData.businessName,
          phone: formData.phone,
          email: formData.email,
          contact: formData.email,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          timezone: formData.timezone,
          challenge: formData.challenge,
          smsConsent: formData.smsConsent,
          businessType: "HVAC",
          selectedTier: "HVAC Funnel — Starter Plan " + (billing === "yearly" ? `($${setupFee} + $120/mo, billed yearly)` : `($${setupFee} + $150/mo)`),
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to submit request.");
      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred. Please try again.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* Format date for display */
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const d = new Date(dateStr + "T12:00:00");
    return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  };

  /* Get timezone label */
  const tzLabel = US_TIMEZONES.find((t) => t.value === formData.timezone)?.label || formData.timezone;

  return (
    <section id="book" className="py-16 md:py-24 bg-[#10222F]">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* Founder intro */}
        <FadeIn>
          <div className="flex gap-5 items-center mb-12 max-w-[640px]">
            <Image
              src="/images/haider.png"
              alt="Haider Ali — Founder, CloseCove"
              width={72}
              height={72}
              className="rounded-full object-cover flex-none border-2 border-white/20"
            />
            <p className="text-[17px] text-[#C3D8E3]">
              I&apos;m Haider, and I built CloseCove myself. We&apos;re onboarding
              our first local clients, which is why the guarantee is on us — not
              you.
            </p>
          </div>
        </FadeIn>

        <div className="flex flex-wrap gap-12 lg:gap-20 items-start">
          {/* Left — Form */}
          <FadeIn className="flex-[1_1_420px]">
            <h2 className="font-extrabold text-[clamp(26px,3.5vw,38px)] tracking-[-0.01em] text-white mb-2">
              Request a free 15-minute call
            </h2>
            <p className="text-[16px] text-[#8FA8B8] mb-8">
              Tell us about your HVAC business. We&apos;ll show you exactly where
              leads are slipping through.
            </p>

            {submitted ? (
              <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#1E7B3A]/20 border border-[#1E7B3A]/30 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7 text-[#4ADE80]" />
                </div>
                <h3 className="text-2xl font-bold text-white">Request received!</h3>
                <p className="text-[#8FA8B8] text-[15px] max-w-md mx-auto">
                  Thanks, {formData.name}! We&apos;ve got the details for {formData.businessName}.
                  {formData.preferredDate && formData.preferredTime && (
                    <> Your preferred time is {formatDate(formData.preferredDate)} at {formData.preferredTime} {tzLabel}.</>
                  )}
                  {" "}We&apos;ll confirm your call by email within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMessage && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {errorMessage}
                  </div>
                )}

                <input type="hidden" name="businessType" value="HVAC" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[11px] uppercase tracking-wider text-[#8FA8B8] font-medium mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="name" type="text" required placeholder="Alex Taylor"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#F26A21]/50 focus:ring-1 focus:ring-[#F26A21]/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="businessName" className="block text-[11px] uppercase tracking-wider text-[#8FA8B8] font-medium mb-1.5">
                      Business Name *
                    </label>
                    <input
                      id="businessName" type="text" required placeholder="Morgan Heating &amp; Cooling"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#F26A21]/50 focus:ring-1 focus:ring-[#F26A21]/30 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-[11px] uppercase tracking-wider text-[#8FA8B8] font-medium mb-1.5">
                      Phone *
                    </label>
                    <input
                      id="phone" type="tel" required placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#F26A21]/50 focus:ring-1 focus:ring-[#F26A21]/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[11px] uppercase tracking-wider text-[#8FA8B8] font-medium mb-1.5">
                      Email *
                    </label>
                    <input
                      id="email" type="email" required placeholder="alex@morganheating.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#F26A21]/50 focus:ring-1 focus:ring-[#F26A21]/30 transition-colors"
                    />
                  </div>
                </div>

                {/* Preferred date + time + timezone */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="preferredDate" className="block text-[11px] uppercase tracking-wider text-[#8FA8B8] font-medium mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      id="preferredDate" type="date" required min={minDate}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#F26A21]/50 focus:ring-1 focus:ring-[#F26A21]/30 transition-colors [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label htmlFor="preferredTime" className="block text-[11px] uppercase tracking-wider text-[#8FA8B8] font-medium mb-1.5">
                      Preferred Time *
                    </label>
                    <select
                      id="preferredTime" required
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F26A21]/50 focus:ring-1 focus:ring-[#F26A21]/30 transition-colors appearance-none [color-scheme:dark]"
                    >
                      <option value="" disabled className="bg-[#10222F] text-white/50">Select time</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className="bg-[#10222F] text-white">{slot}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="timezone" className="block text-[11px] uppercase tracking-wider text-[#8FA8B8] font-medium mb-1.5">
                      Time Zone *
                    </label>
                    <select
                      id="timezone" required
                      value={formData.timezone}
                      onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F26A21]/50 focus:ring-1 focus:ring-[#F26A21]/30 transition-colors appearance-none [color-scheme:dark]"
                    >
                      <option value="" disabled className="bg-[#10222F] text-white/50">
                        {detectedTz ? "Detected" : "Select zone"}
                      </option>
                      {US_TIMEZONES.map((tz) => (
                        <option key={tz.value} value={tz.value} className="bg-[#10222F] text-white">{tz.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="challenge" className="block text-[11px] uppercase tracking-wider text-[#8FA8B8] font-medium mb-1.5">
                    What&apos;s your biggest challenge with missed calls?
                  </label>
                  <textarea
                    id="challenge" rows={3}
                    placeholder="e.g. We miss calls after 5 p.m. and on weekends, customers call the next company..."
                    value={formData.challenge}
                    onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#F26A21]/50 focus:ring-1 focus:ring-[#F26A21]/30 transition-colors resize-none"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="smsConsent" type="checkbox" required
                    checked={formData.smsConsent}
                    onChange={(e) => setFormData({ ...formData, smsConsent: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded border-white/20 accent-[#F26A21] cursor-pointer"
                  />
                  <label htmlFor="smsConsent" className="text-[11px] text-[#8FA8B8] leading-relaxed cursor-pointer">
                    I agree to receive SMS messages and calls from CloseCove regarding my inquiry,
                    appointment reminders, and service updates. Message &amp; data rates may apply.
                    Reply STOP to opt out at any time.{" "}
                    <a href="/privacy" target="_blank" className="text-[#F26A21] hover:underline">Privacy Policy</a>
                  </label>
                </div>

                <button
                  type="submit" disabled={isSubmitting}
                  className="w-full bg-[#F26A21] text-white py-4 rounded-full font-semibold text-[16px] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-transform duration-150 ease-in-out hover:-translate-y-0.5"
                >
                  {isSubmitting ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /><span>Sending...</span></>
                  ) : (
                    <><span>Request your call</span><ArrowRight className="w-4 h-4" /></>
                  )}
                </button>

                <p className="text-center text-[11px] text-[#8FA8B8]/60 pt-1">
                  No payment required · 100% confidential · We&apos;ll confirm within one business day
                </p>
              </form>
            )}
          </FadeIn>

          {/* Right — Demo phone + secondary CTA */}
          <FadeIn delay={150} className="flex-[1_1_300px]">
            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8">
              <h3 className="text-white font-bold text-[20px] mb-3">Want to see it first?</h3>
              <p className="text-[#8FA8B8] text-[15px] mb-6 leading-relaxed">
                Call our demo line. Let it ring, hang up, and watch the
                text arrive on your phone within 60 seconds.
              </p>
              <div className="flex items-center gap-4 bg-white/[0.06] border border-white/10 rounded-xl px-5 py-4">
                <div className="relative w-[44px] h-[44px] flex-none">
                  <span className="absolute inset-0 rounded-full bg-[#F26A21] animate-ping opacity-20" />
                  <div className="absolute inset-0 rounded-full bg-[#F26A21] flex items-center justify-center">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <a href="tel:+18889950954" className="font-extrabold text-[22px] text-white no-underline tracking-tight">
                    +1 (888) 995-0954
                  </a>
                  <p className="text-[12px] text-[#8FA8B8]">Free demo — no signup needed</p>
                </div>
              </div>
            </div>

            {/* Safety line */}
            <p className="text-[11px] text-[#8FA8B8]/50 mt-4 leading-relaxed">
              If you smell gas or suspect carbon monoxide, leave the building and call 911.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════════ */
function FunnelFooter() {
  return (
    <footer className="py-7 border-t border-[#10222F]/5">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-wrap gap-6 text-sm text-[#3B5565]">
        <span>CloseCove</span>
        <a href="mailto:hello@closecove.com" className="no-underline hover:text-[#10222F] transition-colors">
          hello@closecove.com
        </a>
        <a href="tel:+18889950954" className="no-underline hover:text-[#10222F] transition-colors">
          +1 (888) 995-0954
        </a>
        <span className="ml-auto">© {new Date().getFullYear()} CloseCove</span>
      </div>
    </footer>
  );
}