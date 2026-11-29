import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import PackagePrice from "./package-price";

describe("Fit Pro package pricing", () => {
  it("shows both standalone coaching plans at 600,000 Toman", () => {
    for (const slug of ["nutrition", "training"]) {
      expect(renderToStaticMarkup(createElement(PackagePrice, { priceRials: 6_000_000, slug }))).toContain("600,000");
    }
  });

  it("places the combined saving badge above its crossed-out original price", () => {
    const html = renderToStaticMarkup(createElement(PackagePrice, { priceRials: 9_990_000, slug: "combined" }));
    expect(html).toContain("999,000");
    expect(html).toContain("201,000 تومان تخفیف");
    expect(html).toContain("1,200,000 تومان");
    expect(html.indexOf("201,000 تومان تخفیف")).toBeLessThan(html.indexOf("<del>1,200,000 تومان</del>"));
  });
});
