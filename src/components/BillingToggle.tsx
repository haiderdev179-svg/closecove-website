"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

export type Billing = "monthly" | "yearly";

// Yearly customers pay 20% less on the monthly fee. The setup fee stays the same.
export const YEARLY_DISCOUNT_PERCENT = 20;
export const yearlyMonthly = (monthly: number) => Math.round((monthly * (100 - YEARLY_DISCOUNT_PERCENT)) / 100);
export const yearlyTotal = (monthly: number) => yearlyMonthly(monthly) * 12;
export const money = (n: number) => "$" + n.toLocaleString("en-US");

// One shared choice, so every toggle on a page (and the inquiry form) always agree
let current: Billing = "monthly";
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
export function setBilling(next: Billing) {
  current = next;
  listeners.forEach((l) => l());
}
export function useBilling(): Billing {
  return useSyncExternalStore(subscribe, () => current, () => "monthly" as Billing);
}

// A price that counts to its new value instead of jumping
export function AnimatedNumber({ value, duration = 420 }: { value: number; duration?: number }) {
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);
  useEffect(() => {
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || shownRef.current === value) {
      shownRef.current = value;
      setShown(value);
      return;
    }
    const begin = shownRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(begin + (value - begin) * eased);
      shownRef.current = next;
      setShown(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // if the browser pauses animation frames (a background tab), still land on the right price
    const settle = setTimeout(() => {
      shownRef.current = value;
      setShown(value);
    }, duration + 120);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
  }, [value, duration]);
  return <span className="tabular-nums">{shown}</span>;
}

// Slides open and closed (height) so the card grows and shrinks gently
export function Reveal({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <div
      aria-hidden={!show}
      className={"grid transition-[grid-template-rows,opacity] duration-300 ease-out " + (show ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

// Slides open and closed (width) for small tags that sit inside a line
export function RevealInline({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <span
      aria-hidden={!show}
      className={"inline-grid transition-[grid-template-columns,opacity] duration-300 ease-out " + (show ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0")}
    >
      <span className="overflow-hidden whitespace-nowrap">{children}</span>
    </span>
  );
}

export function BillingToggle({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const billing = useBilling();
  const wrap = tone === "dark" ? "bg-white/10" : "bg-zinc-200/80 dark:bg-white/10";
  const thumb = tone === "dark" ? "bg-[#F26A21] shadow" : "bg-white shadow dark:bg-white/20";
  const idle = tone === "dark" ? "text-[#C3D8E3] hover:text-white" : "text-zinc-600 hover:text-zinc-950 dark:text-white/60 dark:hover:text-white";
  const on = tone === "dark" ? "text-white" : "text-zinc-950 dark:text-white";
  const item = (value: Billing, label: string) => (
    <button
      type="button"
      onClick={() => setBilling(value)}
      aria-pressed={billing === value}
      className={"relative z-10 w-24 cursor-pointer rounded-full py-1.5 text-center text-[13px] font-semibold transition-colors duration-300 " + (billing === value ? on : idle)}
    >
      {label}
    </button>
  );
  return (
    <div className="inline-flex items-center gap-2" role="group" aria-label="Billing period">
      <div className={"relative inline-flex rounded-full p-1 " + wrap}>
        <span
          aria-hidden
          className={"absolute bottom-1 left-1 top-1 w-24 rounded-full transition-transform duration-300 ease-out " + thumb + (billing === "yearly" ? " translate-x-full" : "")}
        />
        {item("monthly", "Monthly")}
        {item("yearly", "Yearly")}
      </div>
      <span className={"rounded-full px-2.5 py-1 text-[11px] font-bold " + (tone === "light" ? "bg-[#16A34A] text-white shadow-sm" : "bg-[#1E7B3A]/20 text-[#4ADE80]")}>
        Save {YEARLY_DISCOUNT_PERCENT}%
      </span>
    </div>
  );
}
