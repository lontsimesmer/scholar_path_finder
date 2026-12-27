import type { ReactNode } from "react";
import { Mail } from "lucide-react";

import { useLanguage } from "@/i18n/language";
import { buildMailtoHref, COMPANY_EMAIL } from "@/lib/company";
import { cn } from "@/lib/utils";

interface MailtoContactCardProps {
  prompt: string;
  /** Pre-filled subject of the email opened in the visitor's mail client. */
  subject: string;
  className?: string;
  children?: ReactNode;
}

const MailtoContactCard = ({ prompt, subject, className, children }: MailtoContactCardProps) => {
  const { t } = useLanguage();

  return (
    <div
      className={cn(
        "rounded-[1.5rem] border border-primary/15 bg-white p-6 shadow-soft sm:p-8",
        className,
      )}
    >
      <p className="text-[10px] font-bold uppercase tracking-widest text-primary/70">
        {t.directContact.label}
      </p>
      <p className="mt-2 text-lg font-semibold leading-snug text-foreground">{prompt}</p>

      <a
        href={buildMailtoHref(COMPANY_EMAIL, subject)}
        className="mt-5 inline-flex max-w-full items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="break-all">{COMPANY_EMAIL}</span>
      </a>
      <p className="mt-3 text-xs text-muted-foreground">{t.directContact.hint}</p>

      {children}
    </div>
  );
};

export default MailtoContactCard;
