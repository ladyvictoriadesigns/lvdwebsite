import Image from "next/image";
import Link from "next/link";

const RESOURCES = [
  {
    href: "/venue-checklist",
    image: "/venue-checklist/cover-standard.jpg",
    alt: "The cover of Before You Book the Venue, the complimentary venue checklist from Lady Victoria Designs",
    eyebrow: "Free Venue Checklist",
    title: "Before You Book the Venue",
    line: "The complete checklist our planners work from — every question to ask on a venue tour, and the one rule that protects your deposit.",
    cta: "Read the Checklist",
  },
  {
    href: "/wedding-budget-workbook",
    image: "/wedding-budget-workbook/reception-ballroom.jpg",
    alt: "A ballroom reception designed by Lady Victoria Designs, with a floral wall, sweetheart table, and crystal chandeliers",
    eyebrow: "Free Budget Workbook",
    title: "The Luxury Wedding Budget & Investment Workbook",
    line: "What a wedding really costs, planned honestly — the four rules, both venue models, every category priced, and sample budgets from $50,000 to $500,000.",
    cta: "Read the Workbook",
  },
];

export default function Resources() {
  return (
    <section className="w-full bg-ivory text-ink border-b border-ink/20 px-6 md:px-12 py-20 md:py-28">
      <div className="w-full max-w-[1440px] mx-auto">
        {/* Heading */}
        <div className="max-w-2xl mb-14 md:mb-20">
          <div className="font-body text-[10px] uppercase tracking-[0.25em] text-gold mb-6">
            Complimentary Resources
          </div>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] text-ink mb-6">
            For newly <span className="italic text-gold">engaged</span> couples
          </h2>
          <p className="font-body text-ink/70 leading-relaxed text-sm md:text-base max-w-xl">
            Two guides from our studio, published in full. Read them before your first venue
            tour and before you sign anything — they are the same pages we plan from.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {RESOURCES.map((resource) => (
            <Link key={resource.href} href={resource.href} className="group block">
              <div className="relative w-full aspect-[4/3] overflow-hidden mb-8">
                <Image
                  src={resource.image}
                  alt={resource.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="font-body text-[10px] uppercase tracking-[0.25em] text-gold mb-4">
                {resource.eyebrow}
              </div>
              <h3 className="font-display text-3xl md:text-4xl leading-tight text-ink mb-4 group-hover:text-gold transition-colors">
                {resource.title}
              </h3>
              <p className="font-body text-ink/70 leading-relaxed text-sm md:text-base max-w-md mb-6">
                {resource.line}
              </p>
              <span className="font-body text-[11px] uppercase tracking-[0.25em] text-ink group-hover:text-gold transition-colors">
                {resource.cta} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
