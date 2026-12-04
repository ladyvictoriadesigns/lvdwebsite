import Image from "next/image";
import ChecklistForm from "./ChecklistForm";
import styles from "./venue-checklist.module.css";

const INSIDE = [
  ["10 questions to never leave a tour without", "Including the one most couples miss: can your guest count go down after you sign?"],
  ["Every question that matters", "Hours, capacity, catering, what’s really included, parking, and the true total cost, in plain English."],
  ["One box, three marks", "Asked, told yes, or confirmed in writing, so you know what is still only a promise."],
  ["A multicultural edition", "A dedicated chapter for multiple ceremonies, sacred fire, processions, and family needs."],
];

// The full checklist, transcribed from the "Before You Book the Venue" guide (LVD Edition, Version 2.3).
const START_STEPS = [
  ["Choose your months, then your dates",
    "Decide the time of year first. Pick two months you would be happy to marry in, then choose two or three specific dates inside those months. Having real dates in hand before you contact any venue means every conversation starts with availability — not guesswork."],
  ["Choose your area — wider than you think",
    "Pick a region, not a single city. In the DMV, for example, that might mean Maryland, Washington DC, and Virginia. Giving yourself two or three states multiplies your options — venues, price ranges, and styles you would never see if you searched one zip code alone."],
  ["Decide your style",
    "Know the kind of space you are looking for before you search: a hotel ballroom, a standalone ballroom, an industrial space, a barn, an estate or garden. And decide whether you want a space that is already beautiful — or an empty canvas you can transform completely."],
  ["Decide how your day flows",
    "Will the ceremony, cocktail hour, and reception all happen in one place? Or a church ceremony followed by a reception venue — in which case, how close is the church to the venue? Do you want an outdoor ceremony? These answers change which venues can truly work for your day."],
  ["Build your shortlist — then email, don’t tour",
    "Search online with your dates, area, style, and flow in mind, and list five to ten venues that fit. Do not drive to any of them yet. Email each one with your estimated guest count and your key questions, and ask for two things: a rough estimate of the total cost, and a video walkthrough of the ballroom — most venues will happily film one and send it to you."],
];

const STARTING_POINT: [string, string?][] = [
  ["My two months"],
  ["My dates"],
  ["My area (2–3 states)"],
  ["My style"],
  ["My flow", "All in one venue  /  Church + reception venue  /  Outdoor ceremony"],
  ["My shortlist (5–10 venues)"],
];

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "Date, Hours & Curfew",
    items: [
      "What time may vendors begin load-in, and when must setup be complete?",
      "What time must music, alcohol service, guest activity, and vendor load-out end?",
      "What overtime fees apply to event time, staff, security, cleanup, or late strike?",
      "Is there a local noise ordinance or amplified-sound limit that ends outdoor music earlier than the venue curfew?",
    ],
  },
  {
    title: "Real Capacity & Layout",
    items: [
      "What is the realistic seated capacity with tables, stage, dance floor, entertainment, bars, food stations, lounge furniture, and cultural structures?",
      "Can the full guest count fit in the weather-backup space?",
      "If weather forces a change, by what time must the call be made, and are tents, sidewalls, heaters, or ground flooring permitted?",
      "Does capacity change for multiple ceremonies or room flips?",
    ],
  },
  {
    title: "Alcohol, Bar & Certificates",
    items: [
      "Does the venue hold the required liquor license, or is a temporary permit needed?",
      "Who obtains the permit, licensed bartenders, security, liquor-liability coverage, and certificate of insurance?",
      "Must the venue be named as an additional insured?",
      "What time must alcohol service end, and what bar fees apply?",
    ],
  },
  {
    title: "Catering & Kitchen Rules",
    items: [
      "Is catering exclusive, preferred-list only, or open to outside cultural caterers?",
      "May caterers cook on-site, and are tandoors, grills, fryers, woks, propane, refrigeration, water, ice, and waste disposal permitted?",
      "Can halal, kosher, Jain, vegetarian, vegan, allergy, fasting, and cross-contact requirements be supported?",
    ],
  },
  {
    title: "In-House Rentals",
    items: [
      "Which tables, chairs, linens, tabletop items, bars, staging, dance floors, lounge pieces, and cocktail tables are included?",
      "What quantities, sizes, colors, and conditions are guaranteed?",
      "Are delivery, setup, breakdown, cleaning, reset, and damage fees included?",
      "May the dance floor be wrapped or covered with a custom vinyl wrap or overlay? What adhesive, installation, removal, and floor-protection rules apply, and who is liable for damage to the floor beneath?",
    ],
  },
  {
    title: "Décor Setup, Load-In & Breakdown Access",
    items: [
      "Exactly how many hours are allowed for décor setup before guest arrival?",
      "Exactly how many hours are allowed for décor breakdown and load-out?",
      "Can installation begin the day before, and may décor remain overnight?",
      "Is the space on the same level as the loading entrance?",
      "Is there a loading dock, same-level entry, ramp, or service entrance for large pieces?",
      "What are the freight-elevator interior dimensions, door opening, weight limit, and reservation rules?",
      "Can oversized backdrops, stages, floral installations, carts, and rental furniture fit through every door, hallway, turn, and elevator?",
      "How far is the loading point from the event space, and are there stairs, narrow corridors, carpet, or guest areas on the route?",
      "Are dock times assigned, and can multiple vendors load in together?",
      "Where may décor trucks and production vehicles park after unloading?",
      "Are union labor, venue engineers, security, or venue staff required?",
      "What carts, dollies, lifts, ladders, scissor lifts, forklifts, or pallet jacks are allowed?",
      "When must the room be guest-ready, and who approves room release?",
      "What happens if access is delayed by the venue or a prior event?",
      "What dock, elevator, storage, cleanup, overtime, or late-strike fees apply?",
      "Where may boxes, tools, floral buckets, packaging, and production cases be stored?",
      "Who performs the final walkthrough, and how are damages recorded?",
      "Are real-flame candles permitted (including floating and votive candles), and what glass-enclosure or venue approval rules apply?",
      "What may be attached to walls, ceilings, and floors — and are tape, pins, hooks, confetti, loose petals, or sparklers restricted?",
    ],
  },
  {
    title: "Power, Rigging & Effects",
    items: [
      "How much electrical power is available for lighting, entertainment, catering, and production, and where are the circuits and outlets located?",
      "Are dedicated circuits, a power drop, or a generator required or provided, and what do they cost?",
      "May chandeliers, florals, draping, or installations be hung from the ceiling? What rigging points, weight limits, and rigger requirements apply?",
      "Are cold-spark machines permitted for entrances and first-dance moments, and what fire-marshal, insurance, or venue approvals apply?",
      "Is a low-lying cloud effect (dry ice) permitted for the first dance? What rules apply to dry-ice delivery, storage, and handling, ventilation, and fire-alarm or smoke-detector sensitivity?",
      "Is atmospheric haze permitted for lighting and photography effects?",
      "If the venue loses power, is there backup power, and what happens to the event?",
    ],
  },
  {
    title: "Guest Parking, Valet & Arrival",
    items: [
      "How many guest parking spaces are available?",
      "Is parking complimentary, validated, or paid by guests?",
      "Is valet required or optional, and what are the fee, minimum, staffing, hours, and gratuity rules?",
      "Where are the guest drop-off, accessible drop-off, shuttle, bus, limousine, and rideshare areas?",
      "Is overflow parking available, and is a shuttle required?",
      "Can vendor vehicles park separately from guests?",
      "Are there garage height limits, operating hours, traffic restrictions, or overnight-parking rules?",
      "Is the path from parking safe, accessible, and well lit in bad weather?",
      "Can a cultural procession occur without blocking valet, guest parking, traffic, or emergency access?",
    ],
  },
  {
    title: "Total Cost & Contract",
    items: [
      "Does the quote include rental, service charges, taxes, staffing, security, cleaning, rentals, parking, valet, power, elevators, docks, overtime, and damage deposits?",
      "Does the contract list setup and breakdown hours, loading access, parking, curfew, catering, alcohol, weather, and overtime terms?",
      "Will every important approval be placed in writing?",
      "What deposit and payment schedule does the venue require, and what are the cancellation and postponement terms?",
      "What insurance certificates must each vendor provide, and when are they due to the venue?",
    ],
  },
];

const MULTICULTURAL: { title: string; items: string[] }[] = [
  {
    title: "Multiple Ceremonies & Spaces",
    items: [
      "Can the venue host two or more ceremonies, room transformations, rehearsals, and cultural leaders?",
      "Is a prayer, preparation, or ceremonial holding room available?",
    ],
  },
  {
    title: "Sacred Fire & Ritual Materials",
    items: [
      "Are sacred fire, incense, oil lamps, candles, smoke, rice, petals, powders, water, oils, and ceremonial foods permitted?",
      "What fire-marshal approval, permits, ventilation, protective materials, insurance, cleanup, or staffing are required?",
    ],
  },
  {
    title: "Processions & Grand Entrances",
    items: [
      "Can the property support a baraat or other cultural procession, musicians, dancers, animals, or specialty transportation?",
      "What route, staging, timing, noise, rain, parking, valet, permit, insurance, and security requirements apply?",
    ],
  },
  {
    title: "Attire, Language & Family Needs",
    items: [
      "Are there enough private rooms for attire changes, stylists, family, elders, performers, prayer, nursing, and quiet breaks?",
      "Can programs, signs, screens, ceremonies, interpreters, and announcements use multiple languages?",
    ],
  },
  {
    title: "Extended Timeline & Guest Experience",
    items: [
      "Is the rental window long enough for every ceremony, attire change, meal, performance, photo period, room flip, and rest break?",
      "Where will guests wait during transitions, and can refreshments be served?",
      "Can décor and ceremonial structures remain overnight with secure storage?",
    ],
  },
];

const BEFORE_YOU_SIGN = [
  "Request a complete itemized proposal.",
  "Walk and measure the décor freight path from the truck to the event space.",
  "Confirm setup and breakdown hours in the contract.",
  "Confirm guest parking, valet, accessible drop-off, rideshare, shuttle, and vendor parking.",
  "Review the venue with your planner, caterer, designer, and entertainment team.",
];

function ChecklistList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 font-body text-base text-ink/80 leading-relaxed">
          <span aria-hidden="true" className="mt-[4px] h-[15px] w-[15px] shrink-0 border-[1.5px] border-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ChecklistSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-t-2 border-ink pt-7">
      <h3 className="font-display text-2xl sm:text-[1.7rem] leading-snug mb-6">{title}</h3>
      <ChecklistList items={items} />
    </div>
  );
}

// The pages start scattered and settle into the fan once, on load; the cover lands last.
function GuidePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] aspect-[3/3.1]">
      <div className="absolute left-[2%] top-[9%] w-[60%] rotate-[-7deg]">
        <div className={`${styles.settle} ${styles.fromLeft} shadow-[0_18px_40px_rgba(20,18,15,0.18)]`}>
          <Image src="/venue-checklist/v4-questions-tips.jpg" alt="" width={1100} height={1424} sizes="240px" className="w-full h-auto" />
        </div>
      </div>
      <div className="absolute right-[2%] top-[9%] w-[60%] rotate-[7deg]">
        <div className={`${styles.settle} ${styles.fromRight} shadow-[0_18px_40px_rgba(20,18,15,0.18)]`}>
          <Image src="/venue-checklist/v4-top10.jpg" alt="" width={1100} height={1424} sizes="240px" className="w-full h-auto" />
        </div>
      </div>
      <div className="absolute left-1/2 top-0 w-[66%] -translate-x-1/2">
        <div className={`${styles.settle} ${styles.fromAbove} shadow-[0_24px_50px_rgba(20,18,15,0.25)]`}>
          <Image src="/venue-checklist/cover-standard.jpg" alt="The cover of Before You Book the Venue" width={1100} height={1424}
            sizes="(max-width: 640px) 230px, 270px" priority className="w-full h-auto" />
        </div>
      </div>
    </div>
  );
}

export default function VenueChecklistPage() {
  return (
    <main className="w-full bg-ivory text-ink overflow-x-clip">
      {/* Logo only: an ad landing page has one job, so there is no menu to leave by. */}
      <div className="px-6 md:px-12 pt-7 pb-2 font-display italic text-lg md:text-xl">Lady Victoria Designs</div>

      {/* Hero */}
      <section className="px-6 md:px-12 pt-8 pb-20 lg:pb-28">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-5">Complimentary venue checklist</p>
            <h1 className="font-display text-[clamp(2.6rem,8vw,4.5rem)] leading-[1.02] tracking-tight mb-5">
              Touring venues? <span className="italic text-gold">Start here.</span>
            </h1>
            <p className="font-display text-[clamp(1.3rem,3vw,1.75rem)] leading-snug max-w-xl mb-10">
              Before you book the venue, ask the questions that protect your celebration.
            </p>
            <a href="#get-the-checklist"
              className="inline-flex mb-12 bg-ink text-ivory font-body text-[11px] uppercase tracking-[0.22em] px-8 py-4 rounded-full hover:bg-gold hover:text-ink transition-colors">
              Get the checklist
            </a>
          </div>
          <GuidePreview />
        </div>
      </section>

      {/* What's inside */}
      <section className="bg-ecru/60 px-6 md:px-12 py-20 lg:py-28">
        <div className="max-w-6xl mx-auto">
          <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-4">Inside the guide</p>
          <h2 className="font-display text-[clamp(1.9rem,4.5vw,3rem)] leading-tight mb-12 max-w-2xl">The questions our planners ask on every venue tour.</h2>
          <div className="grid sm:grid-cols-2 gap-x-14 gap-y-10">
            {INSIDE.map(([title, body]) => (
              <div key={title} className="border-t border-ink/15 pt-6">
                <h3 className="font-display text-2xl mb-2">{title}</h3>
                <p className="font-body text-sm md:text-base text-ink/65 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The full checklist, readable on the page */}
      <section className="px-6 md:px-12 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto">
          <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-4">The full checklist</p>
          <h2 className="font-display text-[clamp(1.9rem,4.5vw,3rem)] leading-tight mb-6 max-w-2xl">Before you book the venue, read the whole guide.</h2>
          <p className="font-body text-base md:text-lg text-ink/70 leading-relaxed mb-4">
            This is the complete checklist our planners work from, published here in full. Read it before your first tour, and bring it with you to every one after.
          </p>
          <p className="font-body text-base md:text-lg text-ink/70 leading-relaxed mb-16">
            One box, three marks: as you tour, mark each box three ways — <strong className="text-ink font-semibold">asked</strong>, <strong className="text-ink font-semibold">told yes</strong>, and <strong className="text-ink font-semibold">confirmed in writing</strong> — so you always know what is still only a promise.
          </p>

          {/* Start here */}
          <div className="border-t-2 border-ink pt-7 mb-16">
            <h3 className="font-display text-2xl sm:text-[1.7rem] leading-snug mb-4">Start Here — Before You Contact a Single Venue</h3>
            <p className="font-body text-base md:text-lg text-ink/80 leading-relaxed mb-10">
              The venue search goes wrong when couples start by touring. Start by deciding. These five steps will save you weeks, unnecessary trips, and tours of venues that were never right for you.
            </p>
            <ol className="flex flex-col gap-9 mb-10">
              {START_STEPS.map(([title, body], i) => (
                <li key={title} className="flex gap-5">
                  <span aria-hidden="true" className="font-display text-3xl font-bold text-gold leading-none">{i + 1}</span>
                  <div>
                    <h4 className="font-display text-xl mb-1.5">{title}</h4>
                    <p className="font-body text-base text-ink/75 leading-relaxed">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="font-body text-base text-ink/80 leading-relaxed mb-10">
              Then narrow with facts. The estimates and the videos will cut your list to two or three serious contenders. Tour only those, in person, with the checklist in this guide in hand.
            </p>
            <div className="border border-gold bg-white/60 rounded-2xl p-6 sm:p-8">
              <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-6">Your starting point</p>
              <dl className="flex flex-col gap-5">
                {STARTING_POINT.map(([label, options]) => (
                  <div key={label} className="flex flex-wrap items-end gap-x-3 gap-y-1">
                    <dt className="font-body text-base font-semibold text-ink">{label}:</dt>
                    {options
                      ? <dd className="font-body text-base text-ink/70">{options}</dd>
                      : <dd aria-hidden="true" className="flex-1 min-w-[8rem] border-b border-ink/30">&nbsp;</dd>}
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <p className="font-body text-base md:text-lg text-ink/80 leading-relaxed mb-8">
            A beautiful venue must also support the celebration, décor installation, cultural traditions, guest arrival, and production plan. Use this checklist before paying a deposit.
          </p>
          <div className="border border-gold bg-ecru/60 rounded-2xl p-6 sm:p-8 mb-16">
            <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-3">Before you sign</p>
            <p className="font-display italic text-lg md:text-xl leading-snug">
              If a promise affects your ceremony, décor, food, music, parking, guest count, budget, installation, or timeline, request written confirmation in the contract.
            </p>
          </div>

          <div className="flex flex-col gap-14">
            {SECTIONS.map((section) => (
              <ChecklistSection key={section.title} title={section.title} items={section.items} />
            ))}
          </div>

          {/* Multicultural weddings */}
          <div className="border-t-2 border-ink pt-7 mt-16">
            <h3 className="font-display text-2xl sm:text-[1.7rem] leading-snug mb-10">Questions for Multicultural Weddings</h3>
            <div className="flex flex-col gap-10">
              {MULTICULTURAL.map((group) => (
                <div key={group.title}>
                  <h4 className="font-display text-xl mb-4">{group.title}</h4>
                  <ChecklistList items={group.items} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <ChecklistSection title="Before You Sign" items={BEFORE_YOU_SIGN} />
          </div>

          {/* Closing, from the guide */}
          <div className="text-center mt-20">
            <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-5">Lady Victoria Designs</p>
            <p className="font-display text-[clamp(1.3rem,3vw,1.6rem)] leading-relaxed max-w-2xl mx-auto mb-6">
              Lady Victoria Designs provides luxury wedding planning and full-room event design with thoughtful logistics, strong client advocacy, refined aesthetics, and celebrations that honor each couple’s priorities and traditions.
            </p>
            <p className="font-body text-base text-ink/65 leading-relaxed max-w-xl mx-auto mb-10">
              Planning a multicultural, multi-ceremony, or culturally detailed wedding? We invite you to schedule a design consultation. Bring this checklist and your venue contract — we will review the answers with you and help you confirm the venue can support the celebration you are envisioning.
            </p>
            <div className="bg-ink text-ivory rounded-2xl px-6 py-10 sm:p-12 max-w-2xl mx-auto">
              <p className="font-body text-[10px] uppercase tracking-[0.25em] text-[#D9BC82] font-semibold mb-4">Schedule a consultation</p>
              <p className="font-display text-2xl sm:text-3xl mb-3">Text us at (301) 312-0332</p>
              <p className="font-body text-[11px] uppercase tracking-[0.22em] text-[#D9BC82]">www.ladyvictoriadesigns.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* The one rule */}
      <section className="relative min-h-[70vh] flex items-end">
        <Image src="/venue-checklist/rule-lounge.jpg" alt="An evening reception lounge with a tall gold vase of white roses" fill sizes="100vw" className="object-cover object-[60%_50%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        <div className="relative px-6 md:px-12 pb-16 lg:pb-24 max-w-6xl mx-auto w-full text-ivory">
          <p className="font-body text-[11px] uppercase tracking-[0.28em] text-[#D9BC82] font-semibold mb-4">The one rule</p>
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.02] mb-5 max-w-3xl">“We’re flexible” <span className="italic">is not a yes.</span></h2>
          <p className="font-body text-base md:text-lg text-ivory/80 leading-relaxed max-w-xl">
            If a promise affects your ceremony, décor, food, music, parking, guest count, budget, installation, or timeline, get it confirmed in the contract before you pay the deposit.
          </p>
        </div>
      </section>

      {/* From Irene */}
      <section className="px-6 md:px-12 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-8">
            <Image src="/venue-checklist/irene.jpg" alt="Irene Ntiako" width={192} height={192} className="w-full h-full object-cover object-top" />
          </div>
          <p className="font-display text-[clamp(1.5rem,3.5vw,2.25rem)] leading-snug mb-6">
            “The venue is the first big decision you make, and nearly every decision after it depends on it.”
          </p>
          <p className="font-display italic text-xl mb-1">With care, Irene</p>
          <p className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50">Founder &amp; Creative Director, Lady Victoria Designs</p>
          <a href="#get-the-checklist"
            className="inline-flex mt-12 bg-ink text-ivory font-body text-[11px] uppercase tracking-[0.22em] px-10 py-4 rounded-full hover:bg-gold hover:text-ink transition-colors">
            Get the free checklist
          </a>
        </div>
      </section>

      {/* Get the checklist: the signup + download form, kept exactly as it was. */}
      <section id="get-the-checklist" className="bg-ecru/60 px-6 md:px-12 py-20 lg:py-28">
        <div className="max-w-2xl mx-auto bg-white/60 border border-ink/10 rounded-2xl p-6 sm:p-9 shadow-[0_20px_60px_rgba(20,18,15,0.08)]">
          <h2 className="font-display text-2xl sm:text-3xl mb-2">Get the checklist</h2>
          <p className="font-body text-sm text-ink/60 mb-8">Tell us a little about your wedding and we will send the right edition.</p>
          <ChecklistForm />
        </div>
      </section>

      <footer className="px-6 md:px-12 py-8 border-t border-ink/10 flex flex-wrap justify-between gap-3 font-body text-[11px] text-ink/45">
        <p>© {new Date().getFullYear()} Lady Victoria Designs</p>
        <a href="/privacy" className="hover:text-gold transition-colors">Privacy</a>
      </footer>
    </main>
  );
}
