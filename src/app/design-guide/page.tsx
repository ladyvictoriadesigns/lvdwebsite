import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { INQUIRY_INVESTMENTS } from "@/data/inquiry-investments";
import { INVESTMENT_TIERS } from "@/data/investments";
import styles from "./design-guide.module.css";

export const metadata: Metadata = {
  title: "Design Investment Guide | Lady Victoria Designs",
  description:
    "The Lady Victoria Designs design collections: Signature, Elevated, Bespoke, and Architectural. Florals, rentals, lighting, drapery, and full production, beginning at $12,000.",
};

const WHAT_WE_DO = [
  [
    "Custom Floral Design",
    "Bridal bouquet and personal flowers, ceremony florals, reception centerpieces, sweetheart table design, and stationery and cocktail area florals.",
  ],
  [
    "Specialty Rentals",
    "Curated furniture, linens, tabletop pieces, and finishing details, selected to support the larger design.",
  ],
  [
    "Lighting + Drapery",
    "Uplighting and ambient lighting, ceiling draping and fabric installations, and custom signage lighting.",
  ],
  [
    "Full Service Execution",
    "Full delivery and installation, on-site styling and adjustments, and breakdown and rental returns, handled by our team.",
  ],
];

// Bespoke sits between Elevated and Architectural in the ladder. Its scope is
// written from the studio's own collection descriptions.
const BESPOKE_DETAILS = [
  {
    bold: "Fully Custom Design Concept",
    text: "Deep-dive design session and a fully customized mood board, refined together until it feels exactly right.",
  },
  {
    bold: "Statement Floral Installations",
    text: "Sculptural ceremony pieces, suspended florals, and statement centerpieces designed for your room.",
  },
  {
    bold: "Full Bridal Party Florals",
    text: "Custom bridal bouquet, groom's boutonnière, attendant bouquets, boutonnieres, corsages, and family flowers.",
  },
  {
    bold: "Lighting & Drapery Design",
    text: "Custom lighting, drapery, and stage and dance floor treatments carried through the celebration.",
  },
  {
    bold: "Premium Rental Curation",
    text: "Lounges, bar fronts, signage, and specialty tabletop rentals selected as one cohesive design.",
  },
  {
    bold: "Lead Team Execution",
    text: "Our lead designers manage every detail from setup to breakdown, so you can be fully present.",
  },
];

const TIER_DETAILS: Record<string, { name: string; price: string; tagline: string; items: { bold: string; text: string }[] }> = {};
for (const t of INVESTMENT_TIERS) {
  TIER_DETAILS[t.id] = { name: t.name, price: t.price, tagline: t.tagline, items: t.deliverables };
}
TIER_DETAILS["elevated-production"] = {
  name: "Bespoke Collection",
  price: "FROM $35,000 – $55,000",
  tagline: "Fully custom, from first sketch to final candle.",
  items: BESPOKE_DETAILS,
};

const TESTIMONIALS = [
  "You took this wedding to a whole other level and for that we are forever grateful.",
  "I want to get married every weekend just to see the room reveal over and over again. She brought my vision of my dream wedding to reality.",
];

export default function DesignGuidePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Lady Victoria Designs · Design Investment Guide</p>
        <h1>Luxury wedding florals and romantic candlelight</h1>
        <p className={styles.heroSub}>Full service floral · Rentals · Production aesthetics</p>
        <div className={styles.heroImage}>
          <Image
            src={INVESTMENT_TIERS[0].image}
            alt="A fully produced wedding reception designed by Lady Victoria Designs"
            width={1600}
            height={1000}
            priority
          />
        </div>
      </section>

      <section className={styles.intro}>
        <h2>Design with intention</h2>
        <p>
          At Lady Victoria Designs, we believe your wedding should feel like a story — not a
          spreadsheet. We don&apos;t just create florals. We craft immersive environments that
          reflect your love, your style, and your vision. From the first mood board to the final
          candle lit, we&apos;re with you — designing every detail with intention, elegance, and
          heart.
        </p>
        <p>
          This guide will walk you through the ways we work with couples. Each collection is
          fully customizable, and every design is built around your vision. Whether you&apos;re
          dreaming of lush florals and candlelight or a full-scale transformation, we&apos;ll
          help you bring it to life — beautifully and effortlessly.
        </p>
      </section>

      <section className={styles.whatWeDo}>
        {WHAT_WE_DO.map(([title, text]) => (
          <div key={title} className={styles.doCard}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className={styles.collections}>
        <p className={styles.eyebrow}>The Collections</p>
        <h2>Investment options</h2>
        <p className={styles.collectionsIntro}>
          Our floral and event design collections begin at $12,000 and include design, florals,
          rentals, lighting, draping, stage and dancefloor wraps, and styling. Planning,
          entertainment, and catering are quoted as separate investments.
        </p>
        <div className={styles.cards}>
          {INQUIRY_INVESTMENTS.map((c) => (
            <div key={c.id} className={styles.card}>
              {"popular" in c && c.popular ? <span className={styles.badge}>Most Popular</span> : null}
              <h3>{c.label}</h3>
              <p className={styles.cardTier}>{c.tier}</p>
              <p>{c.sub}.</p>
            </div>
          ))}
        </div>
        <p className={styles.note}>
          * Final pricing is tailored to your guest count, floral selections, and design
          complexity.
        </p>
      </section>

      {INQUIRY_INVESTMENTS.map((c) => {
        const detail = TIER_DETAILS[c.id];
        if (!detail) return null;
        return (
          <section key={c.id} className={styles.tier}>
            <p className={styles.eyebrow}>{detail.price}</p>
            <h2>{detail.name}</h2>
            <p className={styles.tagline}>{detail.tagline}</p>
            <div className={styles.deliverables}>
              {detail.items.map((d) => (
                <div key={d.bold} className={styles.deliverable}>
                  <h4>{d.bold}</h4>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <section className={styles.voices}>
        <p className={styles.eyebrow}>Kind Words</p>
        {TESTIMONIALS.map((q) => (
          <blockquote key={q.slice(0, 24)} className={styles.quote}>
            “{q}”
          </blockquote>
        ))}
      </section>

      <section className={styles.cta}>
        <h2>Let&apos;s begin</h2>
        <p>
          Tell us about your celebration, and within a few days you&apos;ll receive a custom
          quote tailored to your wedding.
        </p>
        <div className={styles.ctaRow}>
          <Link href="/inquire" className={styles.ctaButton}>
            Begin Your Inquiry
          </Link>
          <a href="sms:+13013120332" className={styles.ctaText}>
            Text (301) 312-0332
          </a>
        </div>
      </section>
    </main>
  );
}
