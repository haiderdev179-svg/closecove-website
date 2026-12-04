import type { Metadata } from "next";
import DraggableVideo from "@/components/DraggableVideo";

export const metadata: Metadata = {
  title: "Missed-call text-back for roofers | CloseCove",
  description:
    "When you're on a roof and can't answer, CloseCove texts the caller back within 60 seconds and collects the booking request. $300 setup, no contract, conditional 30-day setup fee refund.",
  openGraph: {
    title: "Missed-call text-back for roofers | CloseCove",
    description:
      "When you're on a roof and can't answer, CloseCove texts the caller back within 60 seconds and collects the booking request. $300 setup, no contract, conditional 30-day setup fee refund.",
    url: "https://www.closecove.com/roofing",
    images: [{ url: "https://closecove.com/images/og-roofing.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Missed-call text-back for roofers | CloseCove",
    description:
      "When you're on a roof and can't answer, CloseCove texts the caller back within 60 seconds and collects the booking request. $300 setup, no contract, conditional 30-day setup fee refund.",
    images: ["https://closecove.com/images/og-roofing.png"],
  },
};

export default function RoofingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <DraggableVideo />
    </>
  );
}

