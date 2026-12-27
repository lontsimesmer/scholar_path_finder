import { render, screen, within } from "@testing-library/react";
import type { ReactElement } from "react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import Partnerships from "@/components/Partnerships";
import ProfessionalMobility from "@/components/ProfessionalMobility";
import TalentSourcing from "@/components/TalentSourcing";
import { LanguageProvider } from "@/i18n/LanguageContext";

const renderAt = (path: string, ui: ReactElement) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>{ui}</LanguageProvider>
    </MemoryRouter>,
  );

const getSubject = (link: HTMLElement) => {
  const href = link.getAttribute("href") ?? "";
  expect(href.startsWith("mailto:powerprestation@gmail.com?subject=")).toBe(true);
  return decodeURIComponent(href.split("subject=")[1]);
};

describe("direct email contact in professional rubrics", () => {
  it.each([
    {
      name: "Mobilité professionnelle",
      ui: <ProfessionalMobility />,
      sectionId: "professional-mobility",
      subject: "Demande d’accompagnement – Mobilité professionnelle",
    },
    {
      name: "Sourcing de talents",
      ui: <TalentSourcing />,
      sectionId: "talent-sourcing",
      subject: "Demande de partenariat – Sourcing de talents",
    },
    {
      name: "Coopération internationale",
      ui: <Partnerships />,
      sectionId: "partnerships",
      subject: "Proposition de coopération internationale",
    },
  ])("$name exposes a visible mailto link with its own subject", ({ ui, sectionId, subject }) => {
    const { container } = renderAt("/fr", ui);

    const section = container.querySelector(`section#${sectionId}`);
    expect(section).not.toBeNull();

    const link = within(section as HTMLElement).getByRole("link", {
      name: /powerprestation@gmail\.com/,
    });
    expect(getSubject(link)).toBe(subject);
  });

  it("places the rubric image under the title and before the text", () => {
    renderAt("/fr", <TalentSourcing />);

    const heading = screen.getByRole("heading", { level: 2, name: /Sourcing de\s*talents/ });
    const image = screen.getByRole("img", {
      name: "Examen d'un dossier de candidature lors d'un entretien",
    });
    const firstParagraph = screen.getByText(/identification et la présélection de profils/);

    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(image.compareDocumentPosition(firstParagraph) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("uses translated subjects on the English site", () => {
    renderAt("/en", <TalentSourcing />);

    const link = screen.getByRole("link", { name: /powerprestation@gmail\.com/ });
    expect(getSubject(link)).toBe("Partnership request – Talent sourcing");
  });
});
