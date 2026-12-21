import { ApproachSection } from "../components/approach-section";
import { BlogPreviewSection } from "../components/blog-preview-section";
import { ContactSection } from "../components/contact-section";
import { CustomersSection } from "../components/customers-section";
import { EngagementsSection } from "../components/engagements-section";
import { FaqSection } from "../components/faq-section";
import { GettingStartedSection } from "../components/getting-started-section";
import { Hero } from "../components/hero";
import { ProductsSection } from "../components/products-section";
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
        <TalentSection />
        <ApproachSection />
        <ServicesSection />
        <EngagementsSection />
        <ProductsSection />
        <CustomersSection />
        <BlogPreviewSection />
        <GettingStartedSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
