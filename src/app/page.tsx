
import CollapsingHero from "@/components/sections/CollapsingHero";
import ShopSign from "@/components/sections/ShopSign";
import MasterpieceStatement from "@/components/sections/MasterpieceStatement";
import ParallaxDivider from "@/components/sections/ParallaxDivider";
import SignatureWork from "@/components/sections/SignatureWork";
import CurtsyStatement from "@/components/sections/CurtsyStatement";
import Services from "@/components/sections/Services";
import MeetIrene from "@/components/sections/MeetIrene";
import Testimonials from "@/components/sections/Testimonials";
import Resources from "@/components/sections/Resources";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden block">

      <CollapsingHero />
      <MasterpieceStatement />
      <SignatureWork />
      <CurtsyStatement />
      <MeetIrene />
      {/* Credibility and SweepingCurtsy are parked for possible reuse. */}
      <ParallaxDivider />
      <Services />
      {/* Shop sign sits after Investments (TJ, Dec 4 2026); it was directly under the hero. */}
      <ShopSign />
      <Testimonials />
      <Resources />
      <Contact />
    </main>
  );
}
