import { ArrowRight, Briefcase, Globe2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/i18n/language";

const ProfessionalMobility = () => {
  const { t } = useLanguage();

  const pillars = [
    { icon: Users, label: t.professionalMobility.badge },
    { icon: Globe2, label: t.partnerships.badge },
  ];

  return (
    <section id="professional-mobility" className="section-padding bg-secondary/20">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          {/* Content */}
          <div className="space-y-8">
            <SectionHeading
              badge={t.professionalMobility.badge}
              title={t.professionalMobility.title}
              highlight={t.professionalMobility.titleHighlight}
              subtitle={t.professionalMobility.body}
              align="left"
            />

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button size="xl" asChild className="group px-10 w-full sm:w-auto">
                <a
                  href="#partnerships"
                  className="flex items-center justify-center gap-2 w-full"
                >
                  {t.partnerships.contact.cta}
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </Button>
            </div>
          </div>

          {/* Visual accent */}
          <div className="relative">
            <div className="rounded-[2rem] border border-border/40 bg-white p-8 shadow-medium sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/10 bg-primary/5 text-primary">
                <Briefcase className="h-8 w-8" />
              </div>

              <div className="mt-8 grid gap-4">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="flex items-center gap-4 rounded-2xl border border-border/40 bg-secondary/20 px-5 py-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-white text-primary">
                      <pillar.icon className="h-5 w-5" />
                    </div>
                    <span className="text-base font-semibold text-foreground/80">
                      {pillar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalMobility;
