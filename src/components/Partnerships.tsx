import { ArrowRight, Building2, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/i18n/language";

const PARTNER_EMAIL = "powerprestationint@gmail.com";
const PARTNER_PHONE_DISPLAY = "+(237) 674 819 411";
const PARTNER_PHONE_HREF = "tel:+237674819411";

const Partnerships = () => {
  const { t } = useLanguage();
  const { contact } = t.partnerships;

  return (
    <section id="partnerships" className="section-padding bg-navy/5">
      <div className="section-container space-y-12">
        <SectionHeading
          badge={t.partnerships.badge}
          title={t.partnerships.title}
          highlight={t.partnerships.titleHighlight}
          subtitle={t.partnerships.body}
        />

        {/* Dedicated contact space for institutional & professional partners */}
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-border/40 bg-white p-8 shadow-medium sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-primary/5 text-primary">
              <Building2 className="h-7 w-7" />
            </div>

            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {contact.title}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground/90">
                  {contact.description}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={`mailto:${PARTNER_EMAIL}`}
                  className="group flex items-start gap-3 rounded-2xl border border-border/40 bg-secondary/20 p-4 transition-transform hover:translate-x-1"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-white text-primary transition-all group-hover:bg-primary group-hover:text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                      {contact.emailLabel}
                    </p>
                    <p className="break-words text-sm font-semibold text-foreground/80">
                      {PARTNER_EMAIL}
                    </p>
                  </div>
                </a>

                <a
                  href={PARTNER_PHONE_HREF}
                  className="group flex items-start gap-3 rounded-2xl border border-border/40 bg-secondary/20 p-4 transition-transform hover:translate-x-1"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-white text-primary transition-all group-hover:bg-primary group-hover:text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                      {contact.phoneLabel}
                    </p>
                    <p className="break-words text-sm font-semibold text-foreground/80">
                      {PARTNER_PHONE_DISPLAY}
                    </p>
                  </div>
                </a>
              </div>

              <Button size="xl" asChild className="group px-10 w-full sm:w-auto">
                <a
                  href={`mailto:${PARTNER_EMAIL}`}
                  className="flex items-center justify-center gap-2 w-full"
                >
                  {contact.cta}
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
