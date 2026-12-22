import { useMemo } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import ProfessionalMobility from "@/components/ProfessionalMobility";
import TalentSourcing from "@/components/TalentSourcing";
import Partnerships from "@/components/Partnerships";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useSEO } from "@/hooks/use-seo";
import { useJsonLd } from "@/hooks/use-jsonld";
import { useLanguage } from "@/i18n/language";
import {
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/jsonld";

const Index = () => {
  const { t } = useLanguage();

  useSEO({
    title: t.seo.home.title,
    description: t.seo.home.description,
    keywords: t.seo.home.keywords,
    titleSuffix: false,
  });

  const homeSchemas = useMemo(
    () => [buildOrganizationSchema(), buildLocalBusinessSchema(), buildWebSiteSchema()],
    [],
  );
  useJsonLd("home", homeSchemas);

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header />
      
      <main>
        {/* Hero is always visible first, so no reveal needed here for base, but inside component it is animated */}
        <Hero />

        <div className="relative">
          {/* Transition Hero (White) -> About (Secondary/20) */}
          <div className="absolute inset-x-0 -top-24 h-24 bg-gradient-to-t from-secondary/20 to-transparent pointer-events-none" />
          <ScrollReveal animation="fade-in">
            <About />
          </ScrollReveal>
        </div>

        <div className="relative">
          {/* Transition About (Secondary/20) -> Services (White) */}
          <div className="absolute inset-x-0 -top-24 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
          <ScrollReveal animation="slide-up">
            <Services />
          </ScrollReveal>
        </div>

        {/* Academic mobility process (Navy) */}
        <ScrollReveal animation="slide-up" delay={100}>
          <HowItWorks />
        </ScrollReveal>

        <ScrollReveal animation="slide-up">
          <ProfessionalMobility />
        </ScrollReveal>

        <div className="relative">
          {/* Transition Professional Mobility (Secondary/20) -> Talent Sourcing (White) */}
          <div className="absolute inset-x-0 -top-24 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
          <ScrollReveal animation="slide-up">
            <TalentSourcing />
          </ScrollReveal>
        </div>

        <div className="relative bg-navy/5">
          {/* Transition Talent Sourcing (White) -> Partnerships (Navy/5) */}
          <div className="absolute inset-x-0 -top-24 h-24 bg-gradient-to-t from-navy/5 to-transparent pointer-events-none" />
          <ScrollReveal animation="fade-in">
            <Partnerships />
          </ScrollReveal>
        </div>

        <ScrollReveal animation="fade-in">
          <Testimonials />
        </ScrollReveal>

        <ScrollReveal animation="slide-up">
          <FAQ />
        </ScrollReveal>

        <div className="relative">
          {/* Subtle blend to Contact */}
          <div className="absolute inset-x-0 -top-24 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
          <ScrollReveal animation="slide-up">
            <Contact />
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
