import ImageTextSection, { SectionParagraphs } from "@/components/ImageTextSection";
import MailtoContactCard from "@/components/MailtoContactCard";
import { useLanguage } from "@/i18n/language";
import professionalMobilityImage from "@/assets/professional-mobility.jpg";

const ProfessionalMobility = () => {
  const { t } = useLanguage();
  const section = t.professionalMobility;

  return (
    <ImageTextSection
      id="professional-mobility"
      className="bg-secondary/20"
      badge={section.badge}
      title={section.title}
      highlight={section.titleHighlight}
      image={{
        src: professionalMobilityImage,
        alt: section.imageAlt,
        width: 1600,
        height: 1067,
      }}
    >
      <SectionParagraphs paragraphs={section.paragraphs} />
      <MailtoContactCard prompt={section.contact.prompt} subject={section.contact.subject} />
    </ImageTextSection>
  );
};

export default ProfessionalMobility;
