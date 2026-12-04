import type { Metadata } from "next";

const COVER_IMAGE = "/wedding-budget-workbook/reception-ballroom.jpg";
const COVER_ALT =
  "A ballroom reception designed by Lady Victoria Designs, with a floral wall, sweetheart table, and crystal chandeliers";

export const metadata: Metadata = {
  title: "The Luxury Wedding Budget & Investment Workbook | Free Wedding Budget Workbook",
  description:
    "Read the full free wedding budget workbook from Lady Victoria Designs — the four rules, how to choose a venue model, how to price every category honestly, the questions to ask every vendor, and six sample allocations from $50,000 to $500,000 — and download the PDF edition to plan with.",
  alternates: { canonical: "/wedding-budget-workbook" },
  openGraph: {
    title: "The Luxury Wedding Budget & Investment Workbook | Free Wedding Budget Workbook",
    description:
      "A clear, calm way to plan what your celebration will really cost — read the full workbook and download the PDF edition, complimentary from Lady Victoria Designs.",
    images: [{ url: COVER_IMAGE, alt: COVER_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Luxury Wedding Budget & Investment Workbook | Free Wedding Budget Workbook",
    description:
      "A clear, calm way to plan what your celebration will really cost — read the full workbook and download the PDF edition, complimentary from Lady Victoria Designs.",
    images: [COVER_IMAGE],
  },
};

export default function WeddingBudgetWorkbookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
