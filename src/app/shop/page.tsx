import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Contact from "@/components/sections/Contact";
import ProductCard from "@/components/shop/ProductCard";
import { AVAILABLE_PRODUCTS, PRE_SALE_PRODUCTS, formatPrice, getProductBySlug } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop the Lady Victoria Designs collection: pedestal bowls, crystal lamp shades, risers, vases, and candlelight pieces for celebrations and home. Pre-sale pieces arriving Spring 2027 can be reserved with a deposit.",
  alternates: { canonical: "/shop" },
};

// The three-photo strip under the hero. Each photo opens the piece it shows.
const PHOTO_TILES = [
  {
    title: "Candlelight",
    link: "Shop the taper holders",
    href: "/shop/tall-glass-hurricane-taper-holders-set",
    src: "/shop/hurricane-tapers-event.jpg",
    alt: "Tall glass hurricane taper holders lit along a white floral table",
    position: "center",
  },
  {
    title: "Crystal Lamp Shades",
    link: "Shop the lamp shades",
    href: "/shop/crystal-lamp-shades-small-set",
    src: "/shop/lamp-shades-dahlia.jpg",
    alt: "Three crystal lamp shades glowing over a table of dahlias and roses",
    position: "center 30%",
  },
  {
    title: "Risers & Bowls",
    link: "Shop the mirror riser",
    href: "/shop/round-mirror-centerpiece-riser-gold",
    src: "/shop/mirror-riser-event.jpg",
    alt: "A gold round mirror riser under a centerpiece of pink and red roses",
    position: "center 45%",
  },
];

export default function ShopPage() {
  const featured = getProductBySlug("fisher-pedestal-bowl-white");
  return (
    <main className="w-full bg-ivory text-ink flex flex-col relative">
      {/* HERO: store-style split. Pitch on the left, photo with a featured piece on the right. */}
      <section className="w-full px-6 md:px-12 pt-24 md:pt-28 pb-12 md:pb-16">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:min-h-[calc(88svh-7rem)]">
          <div className="lg:col-span-5 flex flex-col justify-center gap-6 order-last lg:order-first">
            <span className="self-start inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-3.5 py-1.5 font-body text-[12px] font-medium text-ink/80">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              Pre-sale now open, arriving Spring 2027
            </span>
            <h1 className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[1.02] tracking-tight text-ink text-balance">
              Tablescape pieces, straight from the studio.
            </h1>
            <p className="font-body text-[16px] md:text-[17px] leading-relaxed text-ink/65 max-w-md">
              The lamp shades, pedestal bowls, risers, and candlelight Irene styles real weddings with. Now for
              your own table.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#pre-sale"
                className="rounded-full bg-ink text-ivory px-7 py-3.5 font-body text-[14px] font-medium hover:bg-ink/85 transition-colors"
              >
                Shop all pieces
              </a>
              <a
                href="#available-now"
                className="rounded-full border border-ink/20 text-ink px-7 py-3.5 font-body text-[14px] font-medium hover:border-ink/50 transition-colors"
              >
                In stock now
              </a>
            </div>
            <ul className="grid grid-cols-3 gap-4 border-t border-ink/10 pt-6 mt-2 max-w-md font-body text-[12px] md:text-[13px] leading-snug text-ink/60">
              <li>50% deposit reserves a piece</li>
              <li>Balance due when it arrives</li>
              <li>Secure checkout by Stripe</li>
            </ul>
          </div>

          <div className="lg:col-span-7 relative min-h-[420px] sm:min-h-[520px] rounded-3xl overflow-hidden bg-ecru">
            <Image
              src="/shop/fisher-bowl-white-event.jpg"
              alt="A Lady Victoria Designs table with white Fisher pedestal bowls, crystal lamp shades, and candlelight"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "center 55%" }}
            />
            {featured && (
              <Link
                href={`/shop/${featured.slug}`}
                className="group absolute left-4 bottom-4 right-4 sm:right-auto sm:w-[340px] flex items-center gap-3 rounded-2xl bg-ivory/95 backdrop-blur-md p-3 shadow-[0_12px_32px_-12px_rgba(20,18,15,0.45)]"
              >
                <span className="relative w-14 h-14 shrink-0 overflow-hidden rounded-xl bg-ecru">
                  <Image src="/shop/fisher-bowl-white-solo.jpg" alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="font-body text-[11px] text-ink/50">In this photo</span>
                  <span className="font-body text-[14px] font-medium text-ink truncate">{featured.name}</span>
                  <span className="font-body text-[13px] text-ink/65">
                    {formatPrice(featured.price)}
                    {featured.deposit !== undefined && (
                      <span className="hidden sm:inline"> · Reserve for {formatPrice(featured.deposit)}</span>
                    )}
                  </span>
                </span>
                <span className="ml-auto w-9 h-9 shrink-0 rounded-full bg-ink text-ivory flex items-center justify-center text-sm transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* PHOTO STRIP: three tall photos side by side (swipe on phones) */}
      <section className="w-full px-6 md:px-12 pt-4 md:pt-8">
        <div className="max-w-[1440px] mx-auto flex sm:grid sm:grid-cols-3 gap-4 md:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-6 px-6 sm:mx-0 sm:px-0 [scrollbar-width:none]">
          {PHOTO_TILES.map((tile) => (
            <Link
              key={tile.href}
              href={tile.href}
              className="group shrink-0 w-[78%] sm:w-auto snap-start flex flex-col"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-ecru">
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 78vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  style={{ objectPosition: tile.position }}
                />
              </div>
              <h2 className="font-display text-2xl md:text-3xl text-ink mt-5">{tile.title}</h2>
              <span className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/70 mt-2 underline underline-offset-4 decoration-ink/30 group-hover:text-ink group-hover:decoration-ink transition-colors">
                {tile.link}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* PRE-SALE */}
      <section id="pre-sale" className="scroll-mt-20 w-full px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-8 md:mb-10">
            <h2 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] tracking-tight leading-[1.05] text-ink max-w-4xl text-balance">
              Pre-sale.{" "}
              <span className="italic text-ink/45">Reserve today, arriving Spring 2027.</span>
            </h2>
            <span className="font-body text-[13px] text-ink/55 shrink-0">{PRE_SALE_PRODUCTS.length} pieces</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-3 sm:gap-x-5 gap-y-8 sm:gap-y-10">
            {PRE_SALE_PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO BREAK: one full-width photo between the two product grids */}
      <section className="relative w-full h-[70svh] min-h-[420px] bg-ink overflow-hidden flex items-end px-6 sm:px-10 md:px-12 pb-10 md:pb-14">
        <Image
          src="/gallery/laura-ken/1sm08322.jpg"
          alt="Tall white floral centerpieces glowing in a candlelit ballroom styled by Lady Victoria Designs"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 50%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/20 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <h2 className="font-display text-ivory text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight">
            Styled by <span className="italic">the studio</span>
          </h2>
          <Link
            href="/gallery"
            className="self-start md:self-auto font-body text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-ivory underline underline-offset-4 decoration-ivory/50 hover:decoration-ivory transition-colors"
          >
            See our work
          </Link>
        </div>
      </section>

      {/* AVAILABLE NOW */}
      <section id="available-now" className="scroll-mt-20 w-full px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-8 md:mb-10">
            <h2 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] tracking-tight leading-[1.05] text-ink max-w-4xl text-balance">
              Available now.{" "}
              <span className="italic text-ink/45">Ready to bring home today.</span>
            </h2>
            <span className="font-body text-[13px] text-ink/55 shrink-0">{AVAILABLE_PRODUCTS.length} pieces</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-3 sm:gap-x-5 gap-y-8 sm:gap-y-10">
            {AVAILABLE_PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
