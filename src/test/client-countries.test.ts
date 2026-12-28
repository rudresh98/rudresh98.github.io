import { describe, expect, it } from "vitest";
import { clientCountries, countryPosition } from "@/lib/client-countries";
import { en } from "@/lib/messages/en";
describe("Confirmed client geography", () => {
  it("contains exactly the countries and Indian cities supplied by Rudresh", () => {
    expect(clientCountries.map((c) => c.name)).toEqual([
      "United States",
      "United Kingdom",
      "Australia",
      "New Zealand",
      "Germany",
      "Switzerland",
      "Sweden",
      "China",
      "Singapore",
      "Canada",
      "Jodhpur, India",
      "Ahmedabad, India",
      "Jaipur, India",
      "Mumbai, India",
      "Gurgaon, India",
      "Delhi, India",
      "Bangalore, India",
      "Hyderabad, India",
      "Indore, India",
    ]);
    expect(new Set(clientCountries.map((c) => c.code)).size).toBe(
      clientCountries.length,
    );
  });
  it("counts the countries in words the same way the data does", () => {
    // Ten countries abroad plus India, whose nine cities the description counts separately.
    const abroad = clientCountries.filter((c) => !c.code.startsWith("IN-"));
    const cities = clientCountries.filter((c) => c.code.startsWith("IN-"));
    expect(abroad.length + 1).toBe(11);
    expect(cities).toHaveLength(9);
    expect(en.globe.heading).toBe("Clients in eleven countries");
    expect(en.globe.description).toContain("nine cities in India");
    expect(en.collab.description).toContain("clients in eleven countries");
    // Every country abroad, and India, has a translated name.
    expect(Object.keys(en.site.countries)).toHaveLength(abroad.length + 1);
    for (const country of abroad)
      expect(Object.values(en.site.countries)).toContain(country.name);
  });
  it("places representative country markers on the globe", () => {
    for (const c of clientCountries) {
      expect(Math.abs(c.latitude)).toBeLessThanOrEqual(90);
      expect(Math.abs(c.longitude)).toBeLessThanOrEqual(180);
      expect(
        Math.hypot(...countryPosition(c.latitude, c.longitude)),
      ).toBeCloseTo(1);
    }
    expect(countryPosition(0, 0)).toEqual([1, 0, -0]);
    expect(countryPosition(0, 90)[2]).toBeCloseTo(-1);
  });
});
