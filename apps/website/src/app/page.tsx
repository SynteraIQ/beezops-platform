import { ApproachSection } from "../components/approach-section";
import { ContactSection } from "../components/contact-section";
import { EngagementsSection } from "../components/engagements-section";
import { Hero } from "../components/hero";
import { PlatformSection } from "../components/platform-section";
import { ServicesSection } from "../components/services-section";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { TalentSection } from "../components/talent-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ServicesSection />
        <TalentSection />
        <EngagementsSection />
        <PlatformSection />
        <ApproachSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
