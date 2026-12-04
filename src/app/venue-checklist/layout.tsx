import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Before You Book the Venue | Free Venue Checklist",
  description:
    "Read the full free venue checklist from Lady Victoria Designs — every question to ask on a venue tour, from hours and capacity to load-in, power, parking and the true total cost — and download the PDF edition to take with you.",
  alternates: { canonical: "/venue-checklist" },
};

export default function VenueChecklistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
