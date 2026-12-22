import { Building2, Handshake, Phone } from "lucide-react";
import MailtoContactCard from "@/components/MailtoContactCard";
import SectionHeading from "@/components/SectionHeading";
import { SectionParagraphs } from "@/components/ImageTextSection";
import { useLanguage } from "@/i18n/language";

const PARTNER_PHONE_DISPLAY = "+(237) 674 819 411";
const PARTNER_PHONE_HREF = "tel:+237674819411";

const Partnerships = () => {
  const { t } = useLanguage();
  const { strands, contact } = t.partnerships;

  const strandCards = [
    { key: "development", icon: Handshake, ...strands.development },
    { key: "representation", icon: Building2, ...strands.representation },
  ];

  return (
    <section id="partnerships" className="section-padding bg-navy/5">
      <div className="section-container space-y-12">
        <SectionHeading
          badge={t.partnerships.badge}
          title={t.partnerships.title}
          highlight={t.partnerships.titleHighlight}
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {strandCards.map((strand) => (
            <article
              key={strand.key}
              className="flex flex-col gap-6 rounded-[2rem] border border-border/40 bg-white p-8 shadow-medium sm:p-10"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-primary/5 text-primary">
                <strand.icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {strand.title}
              </h3>
              <SectionParagraphs paragraphs={strand.paragraphs} />
            </article>
          ))}
        </div>

        <MailtoContactCard
          className="mx-auto max-w-3xl"
          prompt={contact.prompt}
          subject={contact.subject}
        >
          <a
            href={PARTNER_PHONE_HREF}
            className="mt-6 flex w-fit items-center gap-3 text-sm font-semibold text-foreground/80 transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            <span className="sr-only">{contact.phoneLabel} :</span>
            {PARTNER_PHONE_DISPLAY}
          </a>
        </MailtoContactCard>
      </div>
    </section>
  );
};

export default Partnerships;
