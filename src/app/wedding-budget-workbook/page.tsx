import Image from "next/image";

const PDF_PATH = "/wedding-budget-workbook/luxury-wedding-budget-workbook.pdf";
const COVER_IMAGE = "/wedding-budget-workbook/reception-ballroom.jpg";
const COVER_ALT =
  "A ballroom reception designed by Lady Victoria Designs, with a floral wall, sweetheart table, and crystal chandeliers";

const INSIDE = [
  ["The four rules", "Priorities first, one master budget, all-in numbers, and a protected reserve — the framework every decision hangs on."],
  ["Choose your venue model", "A full-service property and a blank canvas spend the same budget in completely different places. See both, side by side."],
  ["Price every category honestly", "Catering, florals, design, lighting, rentals, and the fees couples miss — what each line really has to cover."],
  ["Sample allocations & worksheets", "Six complete model budgets from $50,000 to $500,000, plus the worksheets to turn your priorities into numbers."],
];

// The workbook's content, transcribed from "The Luxury Wedding Budget & Investment Workbook" (Clean Client Edition, v3).
const FOUR_RULES: [string, string][] = [
  ["Priorities first", "Decide what matters most before you sign anything."],
  ["One master budget", "Every event, vendor, fee, and deadline lives in one place."],
  ["Compare all-in numbers", "Headline prices exclude fees, taxes, labor, and delivery."],
  ["Protect the reserve", "Keep 10–15% uncommitted until final invoices are confirmed."],
];

const RED_FLAGS = [
  "More than 70% committed to venue and food before design is even priced",
  "No contingency reserve",
  "Proposals compared without reading the exclusions",
  "Labor, delivery, strike, tax, and gratuity missing from the totals",
  "Multiple weekend events planned from one wedding-day budget",
];

const VENUE_MODELS: {
  name: string;
  body: string;
  rows: [string, string][];
  note: string;
}[] = [
  {
    name: "Full-Service Venue",
    body: "Hotels, resorts, country clubs, ballrooms. Catering, bar, staffing, tables, chairs, and basic linens typically included.",
    rows: [
      ["Venue, Food & Beverage", "45–55%"],
      ["Floral, Décor & Production", "20–35%"],
      ["Planning", "8–15%"],
      ["Contingency Reserve", "10–15%"],
    ],
    note: "Confirm the minimum spend, which furniture and tabletop items are included, and whether administrative fees are separate from gratuities.",
  },
  {
    name: "Blank-Canvas Venue",
    body: "Estates, museums, vineyards, industrial spaces. The site may be all you get — everything else is brought in.",
    rows: [
      ["Venue", "10–15%"],
      ["Catering & Bar", "20–30%"],
      ["Rentals", "10–15%"],
      ["Floral, Décor & Production", "30–50%"],
      ["Planning", "8–15%"],
      ["Contingency Reserve", "10–15%"],
    ],
    note: "Also price the site itself honestly: tent and flooring, power, restrooms, mobile kitchen, security, parking, and extended install and strike labor.",
  },
];

const DESIGN_LEVELS: [string, string][] = [
  ["Traditional", "10–20%"],
  ["Elevated", "20–30%"],
  ["Luxury", "30–40%"],
  ["Editorial / Highly Customized", "40%+"],
];

const CATEGORIES: { title: string; body: string }[] = [
  {
    title: "Catering & Bar",
    body: "Catering can include culinary production, servers, captains, equipment, and cleanup — confirm exactly what is in. Price cocktail hour, dinner format, children’s and vendor meals, dessert and cake service, and late-night food. Bar costs shift with service hours, guest count, and product tier; clarify hosted vs. consumption pricing, bartenders, corkage, licensing, glassware, and ice.",
  },
  {
    title: "Service Charges, Taxes & Fees",
    body: "A quoted subtotal can rise substantially once service charges, administrative fees, taxes, and staffing land. Example: a $30,000 food-and-beverage subtotal plus a 25% service charge is $37,500 before tax. Ask whether the service charge is a gratuity, which charges are taxable, and request a sample final invoice with every fee shown.",
  },
  {
    title: "Floral Design",
    body: "Floral investment covers materials, recipes, mechanics, vessels, preparation, delivery, installation, and strike. Season, scale, variety, and structure all move the number. Think in full scope: personal flowers, ceremony installations, aisle design, cocktail florals, centerpieces, the head or sweetheart table, entry statements, and hanging work.",
  },
  {
    title: "Décor & Event Design",
    body: "Design creates the visual language of the day — concept, palette, candles, furniture, fabric, custom structures, draping and ceiling treatments, dance-floor treatment, lounge environments, and statement installations.",
  },
  {
    title: "Lighting & Production",
    body: "Lighting decides how florals, architecture, photography, and entertainment are experienced. Budget pin spotting, uplighting, dance-floor and stage lighting, chandeliers, monograms, audio, rigging, power, and the technical crew separately from florals.",
  },
  {
    title: "Rentals & Tabletop",
    body: "Tables, specialty chairs, bars, lounge furniture, linens and napkins, china, flatware, glassware, chargers, dance floors, tents, flooring, and staging — included, partially included, or entirely separate depending on your venue. Reserve specialty inventory early.",
  },
  {
    title: "Stationery & Paper Goods",
    body: "Plan on roughly 2–5% depending on print method and customization. Beyond invitations: save-the-dates, addressing and postage, programs, menus, place cards, seating displays, and signage.",
  },
  {
    title: "Photography, Film & Content",
    body: "Photography may include a second photographer, engagement coverage, film photography, albums, travel, and overtime. Film services range from a highlight film to full documentary edits and raw footage. A social content creator is a separate service from a videographer — budget it separately.",
  },
  {
    title: "Entertainment",
    body: "Ceremony music, cocktail performers, DJ or band, emcee, and cultural or specialty acts — plus sound, backline, stage, power, travel, hospitality riders, and overtime.",
  },
  {
    title: "Fashion & Beauty",
    body: "Budget the complete look, not just the gown: reception look, veil, shoes, jewelry, alterations, steaming, and preservation — and the same care for the wedding party. Beauty typically runs 2–5%: trials, day-of services, extensions, additional artists, travel, early-start fees, and touch-ups.",
  },
  {
    title: "Planning, Design & Coordination",
    body: "Planning fees reflect scope, complexity, guest count, event count, and team size. Clarify what is included: budget management, vendor sourcing, design, contract review, RSVP support, rehearsal management, and the wedding-day team.",
  },
  {
    title: "Transportation & Accommodations",
    body: "Wedding-party and guest transportation, VIP vehicles, getaway car, driver overtime, and parking. For hotels: room blocks, getting-ready and hospitality suites, vendor rooms, cutoff dates, attrition, resort fees, and room-drop fees.",
  },
  {
    title: "The Wedding Weekend",
    body: "Welcome party, rehearsal dinner, and farewell brunch are each their own event — venue, food, beverage, décor, entertainment, stationery, transportation, and their own reserve. Protect the wedding-day budget before expanding the weekend.",
  },
  {
    title: "Guest Experience, Legal & Labor",
    body: "Welcome bags, signage, childcare, late-night food, and cultural experiences make guests feel cared for. Confirm the practical layer too: marriage license, event insurance, liquor licensing, permits, fire and noise rules, and vendor certificates of insurance. And remember labor is a core cost — preparation, delivery, installation, service, strike, and cleanup all take people.",
  },
];

const VENDOR_QUESTIONS: { title: string; items: string[] }[] = [
  {
    title: "Every Venue",
    items: [
      "What is included in the rental fee?",
      "What are the food-and-beverage minimums?",
      "What are the access, installation, and strike windows?",
      "Which vendors are required or restricted?",
      "Are security, valet, insurance, or permits mandatory?",
      "What is the weather backup, and what power is available?",
      "What are the overtime and cleaning fees?",
    ],
  },
  {
    title: "Caterers & Bar Teams",
    items: [
      "Are service charges, tax, rentals, and staffing included?",
      "How are vendor and children’s meals priced?",
      "What is the final guest-count deadline?",
      "What kitchen and service equipment is required?",
      "What are the bar package and overtime terms?",
      "Are cake cutting, corkage, and cleanup additional?",
    ],
  },
  {
    title: "Design, Floral & Rental Teams",
    items: [
      "Does the proposal include delivery, installation, strike, and rental return?",
      "Who supplies candles, structures, linens, and tabletop?",
      "What substitutions may occur?",
      "What venue access is required?",
      "Are rigging, power, permits, and engineering included?",
      "How are damages and missing rentals handled?",
    ],
  },
  {
    title: "Photo, Film & Entertainment Teams",
    items: [
      "How many team members and hours are included?",
      "What are the deliverables and delivery timeline?",
      "What travel, lodging, meals, and parking are required?",
      "What equipment, stage, power, or lighting is needed?",
      "What are the overtime and cancellation terms?",
      "Who owns usage rights?",
    ],
  },
];

const TIMELINE: [string, string][] = [
  ["18–12 months", "Priorities, budget range, guest count, planner, date, venue"],
  ["12–9 months", "Key creative and operational partners secured"],
  ["9–6 months", "Design, rentals, fashion, stationery, rooms, transportation"],
  ["6–3 months", "Menu, production, beauty, entertainment, guest communication"],
  ["3–1 months", "RSVPs, seating, timelines, payments, meals, weather plan"],
  ["Wedding week", "Deliveries, emergency contacts, rehearsal, personal items, final authority"],
];

const EMERGENCY_KIT =
  "Sewing kit and safety pins · fashion tape · stain remover · pain reliever and bandages · tissues and breath mints · phone chargers and power banks · umbrellas and towels · printed timeline and vendor contacts · snacks and water · backup beauty items.";

const CLAUSE =
  "You do not need every subcategory. By eliminating some, you can have a richer experience in the ones you keep. Set the rest to zero and move that money to your priorities.";

const SAMPLE_MODELS: { title: string; rows: [string, string][]; total: string }[] = [
  {
    title: "$50,000 Wedding",
    rows: [
      ["Venue and site", "$4,000"],
      ["Catering", "$10,000"],
      ["Bar and beverage", "$4,000"],
      ["Service charges, taxes, and fees", "$2,000"],
      ["Floral design", "$5,000"],
      ["Décor and event design", "$2,300"],
      ["Rentals and tabletop", "$1,700"],
      ["Lighting and production", "$1,000"],
      ["Photography", "$3,000"],
      ["Film and videography", "$2,000"],
      ["Entertainment", "$4,000"],
      ["Planning and coordination", "$4,000"],
      ["Fashion and attire", "$1,000"],
      ["Beauty", "$400"],
      ["Stationery", "$300"],
      ["Transportation", "$300"],
      ["Reserve", "$5,000"],
    ],
    total: "$50,000",
  },
  {
    title: "$75,000 Wedding",
    rows: [
      ["Venue and site", "$6,000"],
      ["Catering", "$15,000"],
      ["Bar and beverage", "$6,000"],
      ["Service charges, taxes, and fees", "$3,000"],
      ["Floral design", "$7,500"],
      ["Décor and event design", "$3,450"],
      ["Rentals and tabletop", "$2,550"],
      ["Lighting and production", "$1,500"],
      ["Photography", "$4,500"],
      ["Film and videography", "$3,000"],
      ["Entertainment", "$6,000"],
      ["Planning and coordination", "$6,000"],
      ["Fashion and attire", "$1,500"],
      ["Beauty", "$600"],
      ["Stationery", "$500"],
      ["Transportation", "$400"],
      ["Reserve", "$7,500"],
    ],
    total: "$75,000",
  },
  {
    title: "$100,000 Wedding",
    rows: [
      ["Venue and site", "$8,000"],
      ["Catering", "$20,000"],
      ["Bar and beverage", "$8,000"],
      ["Service charges, taxes, and fees", "$4,000"],
      ["Floral design", "$12,500"],
      ["Décor and event design", "$5,750"],
      ["Rentals and tabletop", "$4,250"],
      ["Lighting and production", "$2,500"],
      ["Photography", "$6,000"],
      ["Film and videography", "$4,000"],
      ["Entertainment", "$8,000"],
      ["Planning and coordination", "$7,000"],
      ["Reserve", "$10,000"],
    ],
    total: "$100,000",
  },
  {
    title: "$150,000 Wedding",
    rows: [
      ["Venue and site", "$12,000"],
      ["Catering", "$30,000"],
      ["Bar and beverage", "$12,000"],
      ["Service charges, taxes, and fees", "$6,000"],
      ["Floral design", "$18,750"],
      ["Décor and event design", "$8,625"],
      ["Rentals and tabletop", "$6,375"],
      ["Lighting and production", "$3,750"],
      ["Photography", "$9,000"],
      ["Film and videography", "$6,000"],
      ["Entertainment", "$12,000"],
      ["Planning and coordination", "$10,500"],
      ["Fashion and attire", "$4,000"],
      ["Beauty", "$1,500"],
      ["Stationery", "$1,000"],
      ["Transportation", "$1,000"],
      ["Reserve", "$7,500"],
    ],
    total: "$150,000",
  },
  {
    title: "$250,000 Wedding",
    rows: [
      ["Venue and site", "$20,000"],
      ["Catering", "$50,000"],
      ["Bar and beverage", "$20,000"],
      ["Service charges, taxes, and fees", "$10,000"],
      ["Floral design", "$37,500"],
      ["Décor and event design", "$17,250"],
      ["Rentals and tabletop", "$12,750"],
      ["Lighting and production", "$7,500"],
      ["Photography", "$12,000"],
      ["Film and videography", "$8,000"],
      ["Entertainment", "$17,500"],
      ["Planning and coordination", "$15,000"],
      ["Fashion and attire", "$5,500"],
      ["Beauty", "$2,000"],
      ["Stationery", "$1,500"],
      ["Transportation", "$1,000"],
      ["Reserve", "$12,500"],
    ],
    total: "$250,000",
  },
  {
    title: "$500,000 Wedding",
    rows: [
      ["Venue and site", "$40,000"],
      ["Catering", "$100,000"],
      ["Bar and beverage", "$40,000"],
      ["Service charges, taxes, and fees", "$20,000"],
      ["Floral design", "$75,000"],
      ["Décor and event design", "$34,500"],
      ["Rentals and tabletop", "$25,500"],
      ["Lighting and production", "$15,000"],
      ["Photography", "$20,000"],
      ["Film and videography", "$15,000"],
      ["Entertainment", "$35,000"],
      ["Planning and coordination", "$25,000"],
      ["Fashion and attire", "$14,000"],
      ["Beauty", "$5,000"],
      ["Stationery", "$3,000"],
      ["Transportation", "$3,000"],
      ["Reserve", "$30,000"],
    ],
    total: "$500,000",
  },
];

const WORKSHEETS: { title: string; body: string }[] = [
  {
    title: "Budget Allocation Worksheet",
    body: "Your total working budget, guest count, and contingency reserve, then every category in the workbook — venue and food; design and production; team and coverage; ceremony and personal; paper and guests; logistics; legal; and the wedding weekend — each with its own line to price.",
  },
  {
    title: "Guest Count Scenario Worksheet",
    body: "Ideal, comfortable, and maximum guest counts; estimated cost per guest and the total at each count; guests needing transportation and accommodations; children and vendor meals.",
  },
  {
    title: "Priority Ranking Worksheet",
    body: "Your top three non-negotiables, three categories to simplify, one statement design moment, the most important guest experience, and your preferred venue model and entertainment format.",
  },
  {
    title: "Venue Comparison Worksheet",
    body: "Rental fee, food and beverage minimum, included rentals, required vendors, service charge and tax, parking and security, power and weather plan, and the estimated all-in total — one sheet per venue.",
  },
  {
    title: "Vendor Comparison Worksheet",
    body: "Quoted investment, included services, excluded costs, payment schedule, overtime rate, travel or lodging, and notes, so proposals are compared on equal terms.",
  },
  {
    title: "Payment Tracker",
    body: "Every vendor’s contract total, deposit, installment due, final payment, and what has been paid.",
  },
  {
    title: "Rental & Production Tracker",
    body: "Item, quantity, supplier, unit cost, delivery, setup, and strike, and the final total — with a note to record the damage waiver for each order and who is responsible for rental return.",
  },
  {
    title: "Stationery & Signage Tracker",
    body: "Item, quantity, design deadline, print deadline, postage, and the responsible party for every paper piece.",
  },
  {
    title: "Wedding Weekend Event Tracker",
    body: "Guests, venue, food and beverage, décor, entertainment, and reserve for each event of the weekend, kept separate from the wedding-day budget.",
  },
  {
    title: "Final Investment Review",
    body: "Original budget, current contracted total, remaining payments, uncommitted reserve, potential overtime, weather-plan cost, final guest adjustment, and the projected final total.",
  },
  {
    title: "Final Wedding Checklist",
    body: "Guest count and seating chart finalized, vendor meals ordered, final timeline approved, transportation confirmed, rental order approved, floral and production approved, weather plan approved, all balances scheduled, emergency contacts distributed, welcome items complete, and overtime authority assigned.",
  },
  {
    title: "Notes",
    body: "Key decisions, open questions, follow-up items, and ideas to revisit, kept with the numbers they belong to.",
  },
];

function BoxList({ items }: { items: string[] }) {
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

function ContentSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t-2 border-ink pt-7">
      <h3 className="font-display text-2xl sm:text-[1.7rem] leading-snug mb-6">{title}</h3>
      {children}
    </div>
  );
}

function PercentRows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="flex flex-col">
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-2.5 last:border-b-0">
          <dt className="font-body text-base text-ink/80">{label}</dt>
          <dd className="font-display text-lg text-gold whitespace-nowrap">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SampleModel({ model }: { model: (typeof SAMPLE_MODELS)[number] }) {
  return (
    <div>
      <p className="font-body text-sm italic text-ink/55 leading-relaxed mb-5">{CLAUSE}</p>
      <h4 className="font-display text-xl sm:text-2xl mb-4">{model.title}</h4>
      <dl className="flex flex-col">
        {model.rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-2">
            <dt className="font-body text-[15px] text-ink/75">{label}</dt>
            <dd className="font-body text-[15px] text-ink whitespace-nowrap">{value}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-body text-base font-semibold text-ink">Total</dt>
          <dd className="font-display text-lg font-semibold text-ink whitespace-nowrap">{model.total}</dd>
        </div>
      </dl>
    </div>
  );
}

export default function WeddingBudgetWorkbookPage() {
  return (
    <main className="w-full bg-ivory text-ink overflow-x-clip">
      {/* Logo only: an ad landing page has one job, so there is no menu to leave by. */}
      <div className="px-6 md:px-12 pt-7 pb-2 font-display italic text-lg md:text-xl">Lady Victoria Designs</div>

      {/* Hero */}
      <section className="px-6 md:px-12 pt-8 pb-20 lg:pb-28">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-5">Complimentary budget workbook</p>
            <h1 className="font-display text-[clamp(2.6rem,8vw,4.5rem)] leading-[1.02] tracking-tight mb-5">
              What will your wedding <span className="italic text-gold">really cost?</span>
            </h1>
            <p className="font-display text-[clamp(1.3rem,3vw,1.75rem)] leading-snug max-w-xl mb-4">
              A clear, calm way to plan what your celebration will really cost.
            </p>
            <p className="font-body text-base text-ink/65 leading-relaxed max-w-xl mb-10">
              The Luxury Wedding Budget &amp; Investment Workbook — read it in full below, or take the PDF edition with you.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <a href="#read-the-workbook"
                className="inline-flex bg-ink text-ivory font-body text-[11px] uppercase tracking-[0.22em] px-8 py-4 rounded-full hover:bg-gold hover:text-ink transition-colors">
                Read the workbook
              </a>
              <a href="#get-the-workbook"
                className="inline-flex border border-ink text-ink font-body text-[11px] uppercase tracking-[0.22em] px-8 py-4 rounded-full hover:bg-ink hover:text-ivory transition-colors">
                Get the PDF
              </a>
            </div>
          </div>
          <figure className="max-w-4xl">
            <div className="shadow-[0_24px_50px_rgba(20,18,15,0.22)]">
              <Image src={COVER_IMAGE} alt={COVER_ALT} width={1600} height={1067} priority
                sizes="(max-width: 1024px) 100vw, 896px" className="w-full h-auto" />
            </div>
            <figcaption className="font-body text-[11px] uppercase tracking-[0.2em] text-ink/45 mt-4">
              A Lady Victoria Designs ballroom — and everything in it was a line in a budget first
            </figcaption>
          </figure>
        </div>
      </section>

      {/* What's inside */}
      <section className="bg-ecru/60 px-6 md:px-12 py-20 lg:py-28">
        <div className="max-w-6xl mx-auto">
          <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-4">Inside the workbook</p>
          <h2 className="font-display text-[clamp(1.9rem,4.5vw,3rem)] leading-tight mb-12 max-w-2xl">A budget is not a spending limit. It is a strategy.</h2>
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

      {/* The full workbook, readable on the page */}
      <section id="read-the-workbook" className="px-6 md:px-12 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto">
          <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-4">The full workbook</p>
          <h2 className="font-display text-[clamp(1.9rem,4.5vw,3rem)] leading-tight mb-6 max-w-2xl">Read the whole workbook before you sign anything.</h2>
          <p className="font-body text-base md:text-lg text-ink/70 leading-relaxed mb-16">
            This is the complete workbook our studio plans from, published here in full — the framework, the venue models, every category priced honestly, the vendor questions, and six sample budgets. The PDF edition at the end adds the fill-in worksheets.
          </p>

          {/* Start here */}
          <div className="flex flex-col gap-14 mb-16">
            <ContentSection title="Start Here — How to Use This Workbook">
              <p className="font-body text-base md:text-lg text-ink/80 leading-relaxed mb-5">
                A wedding budget is not a spending limit. It is a strategy — one that turns your priorities into a beautiful celebration without letting overlooked fees and last-minute decisions take control.
              </p>
              <p className="font-body text-base text-ink/75 leading-relaxed">
                Work through this workbook in order: set your framework, choose your venue model, price each category honestly, ask every vendor the right questions, then use the worksheets at the back to turn priorities into numbers. Revisit your allocations whenever the guest count, venue, or design scope changes.
              </p>
            </ContentSection>

            <ContentSection title="The Four Rules">
              <ol className="flex flex-col gap-7">
                {FOUR_RULES.map(([title, body], i) => (
                  <li key={title} className="flex gap-5">
                    <span aria-hidden="true" className="font-display text-3xl font-bold text-gold leading-none">{i + 1}</span>
                    <div>
                      <h4 className="font-display text-xl mb-1.5">{title}.</h4>
                      <p className="font-body text-base text-ink/75 leading-relaxed">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </ContentSection>

            <ContentSection title="Guest Count Economics">
              <p className="font-body text-base text-ink/75 leading-relaxed">
                Guest count touches nearly every line — catering, bar, tables, chairs, linens, stationery, transportation, and staffing. Model three counts (ideal, comfortable, maximum) and know your true per-guest cost. When money gets tight, trimming the list protects quality better than cutting every category a little.
              </p>
            </ContentSection>

            <ContentSection title="Budget Red Flags">
              <BoxList items={RED_FLAGS} />
            </ContentSection>
          </div>

          <p className="font-body text-sm italic text-ink/55 leading-relaxed mb-16">
            The percentages and sample budgets in this workbook are illustrative planning models, not guarantees or market prices. Actual costs vary by location, date, guest count, scope, and contract terms.
          </p>

          {/* Step one */}
          <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-4">Step one</p>
          <h3 className="font-display text-[clamp(1.7rem,4vw,2.4rem)] leading-tight mb-6">Choose Your Venue Model</h3>
          <p className="font-body text-base md:text-lg text-ink/80 leading-relaxed mb-10">
            Your venue type decides where the money flows. A full-service property bundles much of the infrastructure. A blank canvas offers freedom — and a longer list of things to bring in.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            {VENUE_MODELS.map((model) => (
              <div key={model.name} className="border border-gold bg-white/60 rounded-2xl p-6 sm:p-7 flex flex-col">
                <h4 className="font-display text-xl sm:text-2xl mb-3">{model.name}</h4>
                <p className="font-body text-sm text-ink/70 leading-relaxed mb-5">{model.body}</p>
                <PercentRows rows={model.rows} />
                <p className="font-body text-sm text-ink/60 leading-relaxed mt-5">{model.note}</p>
              </div>
            ))}
          </div>

          {/* Step two */}
          <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-4">Step two</p>
          <h3 className="font-display text-[clamp(1.7rem,4vw,2.4rem)] leading-tight mb-12">Price Every Category Honestly</h3>
          <div className="flex flex-col gap-14 mb-16">
            {CATEGORIES.map((category) => (
              <ContentSection key={category.title} title={category.title}>
                <p className="font-body text-base text-ink/75 leading-relaxed">{category.body}</p>
                {category.title === "Décor & Event Design" && (
                  <div className="mt-8 border border-ink/10 bg-white/60 rounded-2xl p-6 sm:p-7">
                    <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-4">
                      Design investment levels — share of the total investment
                    </p>
                    <PercentRows rows={DESIGN_LEVELS} />
                  </div>
                )}
              </ContentSection>
            ))}
          </div>

          <div className="border border-gold bg-ecru/60 rounded-2xl p-6 sm:p-8 mb-16">
            <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-3">Hidden costs &amp; overtime</p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              The most-missed lines: delivery and pickup, setup and strike, vendor meals, parking and lodging, power and generators, postage, gratuities, rain-plan equipment. One extra hour can trigger overtime across the venue, planner, caterer, bar, entertainment, transportation, photo, film, security, and production teams — collect overtime rates at contracting, decide who may approve them, and keep a reserve for extensions.
            </p>
          </div>

          {/* Step three */}
          <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-4">Step three</p>
          <h3 className="font-display text-[clamp(1.7rem,4vw,2.4rem)] leading-tight mb-12">Questions to Ask Every Vendor</h3>
          <div className="flex flex-col gap-14 mb-16">
            {VENDOR_QUESTIONS.map((group) => (
              <ContentSection key={group.title} title={group.title}>
                <BoxList items={group.items} />
              </ContentSection>
            ))}

            <ContentSection title="Your Planning Timeline">
              <dl className="flex flex-col gap-5">
                {TIMELINE.map(([when, what]) => (
                  <div key={when} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <dt className="font-display text-lg text-gold whitespace-nowrap">{when}:</dt>
                    <dd className="font-body text-base text-ink/75 leading-relaxed">{what}</dd>
                  </div>
                ))}
              </dl>
            </ContentSection>

            <ContentSection title="Wedding-Week Emergency Kit">
              <p className="font-body text-base text-ink/75 leading-relaxed">{EMERGENCY_KIT}</p>
            </ContentSection>
          </div>

          {/* Step four */}
          <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-4">Step four</p>
          <h3 className="font-display text-[clamp(1.7rem,4vw,2.4rem)] leading-tight mb-6">Sample Allocations</h3>
          <p className="font-body text-base md:text-lg text-ink/80 leading-relaxed mb-12">
            Six illustrative models. Each totals exactly the budget shown — use the closest one as your starting framework, then move money toward your priorities.
          </p>
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-14 mb-10">
            {SAMPLE_MODELS.map((model) => (
              <SampleModel key={model.title} model={model} />
            ))}
          </div>
          <p className="font-body text-sm italic text-ink/55 leading-relaxed mb-16">
            At $100,000 the model folds fashion, stationery, and transportation into the major categories — adjust to your priorities. At $250,000 and above, multi-day events and major custom production should still be budgeted separately.
          </p>

          {/* Worksheets in the PDF */}
          <div className="border-t-2 border-ink pt-7">
            <h3 className="font-display text-2xl sm:text-[1.7rem] leading-snug mb-4">The Worksheets — in the PDF Edition</h3>
            <p className="font-body text-base text-ink/75 leading-relaxed mb-10">
              The reading above is the whole workbook. The PDF edition adds the fill-in worksheets that turn these priorities into your numbers:
            </p>
            <div className="flex flex-col gap-9">
              {WORKSHEETS.map((sheet) => (
                <div key={sheet.title}>
                  {sheet.title === "Budget Allocation Worksheet" && (
                    <p className="font-body text-sm italic text-ink/55 leading-relaxed mb-3">{CLAUSE}</p>
                  )}
                  <h4 className="font-display text-xl mb-1.5">{sheet.title}</h4>
                  <p className="font-body text-base text-ink/70 leading-relaxed">{sheet.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Closing, from the workbook */}
          <div className="text-center mt-20">
            <p className="font-body text-[10px] uppercase tracking-[0.25em] text-gold font-semibold mb-5">Lady Victoria Designs</p>
            <p className="font-display text-[clamp(1.3rem,3vw,1.6rem)] leading-relaxed max-w-2xl mx-auto mb-6">
              Plan for the experience, not only the event. The strongest wedding budgets are intentional — they protect what matters, price the full cost of every contract, and keep a reserve for the unexpected.
            </p>
            <p className="font-body text-base text-ink/65 leading-relaxed max-w-xl mx-auto mb-10">
              If you are planning a wedding in Maryland, Washington DC, Virginia, Delaware, Pennsylvania, or New Jersey, we would love to help you build a celebration — and a budget — worthy of the day. Begin with a design consultation, and bring this workbook with you.
            </p>
            <div className="bg-ink text-ivory rounded-2xl px-6 py-10 sm:p-12 max-w-2xl mx-auto">
              <p className="font-body text-[10px] uppercase tracking-[0.25em] text-[#D9BC82] font-semibold mb-4">Begin your consultation</p>
              <p className="font-display text-2xl sm:text-3xl mb-3">Text us at (301) 312-0332</p>
              <p className="font-body text-[11px] uppercase tracking-[0.22em] text-[#D9BC82]">www.ladyvictoriadesigns.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* The one line to remember */}
      <section className="relative min-h-[70vh] flex items-end">
        <Image src="/wedding-budget-workbook/sweetheart-stage.jpg" alt="A sweetheart table with white roses and gold chairs on a white stage, designed by Lady Victoria Designs" fill sizes="100vw" className="object-cover object-[50%_40%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        <div className="relative px-6 md:px-12 pb-16 lg:pb-24 max-w-6xl mx-auto w-full text-ivory">
          <p className="font-body text-[11px] uppercase tracking-[0.28em] text-[#D9BC82] font-semibold mb-4">Remember</p>
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.02] mb-5 max-w-3xl">The lowest venue fee is rarely <span className="italic">the lowest total cost.</span></h2>
          <p className="font-body text-base md:text-lg text-ivory/80 leading-relaxed max-w-xl">
            Compare venues by the complete cost of making each one event-ready.
          </p>
        </div>
      </section>

      {/* Get the workbook: direct PDF download. (Email-gated capture is not wired for
          this guide — the leads API has no budget-workbook source; see the build report.) */}
      <section id="get-the-workbook" className="bg-ecru/60 px-6 md:px-12 py-20 lg:py-28">
        <div className="max-w-2xl mx-auto bg-white/60 border border-ink/10 rounded-2xl p-6 sm:p-9 shadow-[0_20px_60px_rgba(20,18,15,0.08)] text-center">
          <h2 className="font-display text-2xl sm:text-3xl mb-2">Get the workbook</h2>
          <p className="font-body text-sm text-ink/60 leading-relaxed mb-8 max-w-md mx-auto">
            The complete PDF edition — all four steps, the six sample allocations, and the fill-in worksheets — complimentary from Lady Victoria Designs.
          </p>
          <a href={PDF_PATH} download
            className="flex items-center justify-center gap-2.5 w-full bg-ink text-ivory font-body text-[13px] sm:text-sm uppercase tracking-[0.12em] font-semibold px-4 py-5 rounded-full shadow-[0_14px_30px_rgba(20,18,15,0.22)] hover:bg-gold hover:text-ink transition-colors">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12" /><path d="m7 11 5 5 5-5" /><path d="M5 21h14" />
            </svg>
            Download the workbook
          </a>
          <p className="font-body text-sm text-ink/60 leading-relaxed mt-8">
            Planning with a designer? Begin with a consultation — text us at{" "}
            <a href="sms:+13013120332" className="text-gold font-semibold hover:underline">(301) 312-0332</a>.
          </p>
        </div>
      </section>

      <footer className="px-6 md:px-12 py-8 border-t border-ink/10 flex flex-wrap justify-between gap-3 font-body text-[11px] text-ink/45">
        <p>© {new Date().getFullYear()} Lady Victoria Designs</p>
        <a href="/privacy" className="hover:text-gold transition-colors">Privacy</a>
      </footer>
    </main>
  );
}
