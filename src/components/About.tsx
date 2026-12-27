import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/language";
import ImageTextSection from "@/components/ImageTextSection";
import { getCompanyYearsOfExistence } from "@/lib/company";
import aboutImage from "@/assets/about-consulting.jpg";

const About = () => {
  const { t } = useLanguage();
  const foundedLine = t.about.founded.replace("{years}", String(getCompanyYearsOfExistence()));

  return (
    <ImageTextSection
      id="about"
      className="bg-secondary/20"
      badge={t.about.badge}
      title={t.about.title}
      highlight={t.about.titleHighlight}
      image={{ src: aboutImage, alt: t.about.imageAlt, width: 1600, height: 1066 }}
    >
      <p className="text-xs font-bold uppercase tracking-widest text-primary/70">{foundedLine}</p>

      <div className="space-y-4">
        <p className="text-lg leading-relaxed text-foreground/85">{t.about.description1}</p>
        <p className="text-lg leading-relaxed text-muted-foreground/90">{t.about.description2}</p>
      </div>

      <div className="grid gap-5 py-2">
        {t.about.highlights.map((item) => (
          <div key={item} className="flex items-start gap-4 group">
            <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <Check className="h-3 w-3" />
            </div>
            <span className="text-base font-medium text-foreground/80 leading-tight">{item}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        <Button size="xl" asChild className="group px-10 w-full sm:w-auto">
          <a href="#contact" className="flex items-center justify-center gap-2 w-full">
            {t.about.learnMore}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </Button>
      </div>
    </ImageTextSection>
  );
};

export default About;
