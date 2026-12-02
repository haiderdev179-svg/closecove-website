"use client";

import { useSyncExternalStore } from "react";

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

export function BillingToggle({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const billing = useBilling();
  const wrap =
    tone === "dark"
      ? "bg-white/10"
      : "bg-zinc-200/80 dark:bg-white/10";
  const idle = tone === "dark" ? "text-[#C3D8E3] hover:text-white" : "text-zinc-600 hover:text-zinc-950 dark:text-white/60 dark:hover:text-white";
  const on = tone === "dark" ? "bg-[#F26A21] text-white shadow" : "bg-white text-zinc-950 shadow dark:bg-white/20 dark:text-white";
  const item = (value: Billing, label: string) => (
    <button
      type="button"
      onClick={() => setBilling(value)}
      aria-pressed={billing === value}
      className={"cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors " + (billing === value ? on : idle)}
    >
      {label}
    </button>
  );
  return (
    <div className="inline-flex items-center gap-2" role="group" aria-label="Billing period">
      <div className={"inline-flex rounded-full p-1 " + wrap}>
        {item("monthly", "Monthly")}
        {item("yearly", "Yearly")}
      </div>
      <span className={"rounded-full px-2.5 py-1 text-[11px] font-bold " + (tone === "light" ? "bg-[#16A34A] text-white shadow-sm" : "bg-[#1E7B3A]/20 text-[#4ADE80]")}>
        Save {YEARLY_DISCOUNT_PERCENT}%
      </span>
    </div>
  );
}
