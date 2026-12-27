import { describe, expect, it } from "vitest";

import { buildMailtoHref, COMPANY_EMAIL, getCompanyYearsOfExistence } from "@/lib/company";

describe("buildMailtoHref", () => {
  it("returns a bare mailto link when no subject is given", () => {
    expect(buildMailtoHref(COMPANY_EMAIL)).toBe("mailto:powerprestation@gmail.com");
    expect(buildMailtoHref(COMPANY_EMAIL, "   ")).toBe("mailto:powerprestation@gmail.com");
  });

  it("encodes accents, dashes and spaces in the subject", () => {
    const href = buildMailtoHref(
      COMPANY_EMAIL,
      "Demande d’accompagnement – Mobilité professionnelle",
    );

    expect(href).toBe(
      "mailto:powerprestation@gmail.com?subject=Demande%20d%E2%80%99accompagnement%20%E2%80%93%20Mobilit%C3%A9%20professionnelle",
    );
    expect(href).not.toContain("+");
    expect(decodeURIComponent(href.split("subject=")[1])).toBe(
      "Demande d’accompagnement – Mobilité professionnelle",
    );
  });
});

describe("getCompanyYearsOfExistence", () => {
  it("counts six years in 2026 for a company founded in 2020", () => {
    expect(getCompanyYearsOfExistence(new Date("2026-06-01"))).toBe(6);
  });

  it("never returns less than one year", () => {
    expect(getCompanyYearsOfExistence(new Date("2020-03-01"))).toBe(1);
  });
});
