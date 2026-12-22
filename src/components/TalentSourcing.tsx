import ImageTextSection, { SectionParagraphs } from "@/components/ImageTextSection";
import MailtoContactCard from "@/components/MailtoContactCard";
import { useLanguage } from "@/i18n/language";
import talentSourcingImage from "@/assets/talent-sourcing.jpg";

const TalentSourcing = () => {
  const { t } = useLanguage();
  const section = t.talentSourcing;

  return (
    <ImageTextSection
      id="talent-sourcing"
      className="bg-white"
      badge={section.badge}
      title={section.title}
      highlight={section.titleHighlight}
      image={{ src: talentSourcingImage, alt: section.imageAlt, width: 1500, height: 1000 }}
    >
      <SectionParagraphs paragraphs={section.paragraphs} />
      <MailtoContactCard prompt={section.contact.prompt} subject={section.contact.subject} />
    </ImageTextSection>
  );
};

export default TalentSourcing;
