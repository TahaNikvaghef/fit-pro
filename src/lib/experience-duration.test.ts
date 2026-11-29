import { describe, expect, it } from "vitest";
import { emptyExperienceDuration, formatExperienceDuration, parseExperienceDuration } from "./experience-duration";

describe("workout experience duration", () => {
  it("formats precise years, months, and days for the intake API", () => {
    expect(formatExperienceDuration({ years: "2", months: "4", days: "9" })).toBe("2 سال، 4 ماه، 9 روز");
    expect(formatExperienceDuration({ years: "", months: "5", days: "" })).toBe("0 سال، 5 ماه، 0 روز");
  });

  it("allows an explicit zero duration but leaves untouched fields empty", () => {
    expect(formatExperienceDuration({ years: "0", months: "0", days: "0" })).toBe("0 سال، 0 ماه، 0 روز");
    expect(formatExperienceDuration(emptyExperienceDuration)).toBe("");
  });

  it("rejects out-of-range parts and restores a saved exact duration", () => {
    expect(formatExperienceDuration({ years: "81", months: "0", days: "0" })).toBe("");
    expect(formatExperienceDuration({ years: "1", months: "12", days: "0" })).toBe("");
    expect(formatExperienceDuration({ years: "1", months: "0", days: "31" })).toBe("");
    expect(parseExperienceDuration("3 سال، 2 ماه، 8 روز")).toEqual({ years: "3", months: "2", days: "8" });
    expect(parseExperienceDuration("تازه‌کار")).toEqual(emptyExperienceDuration);
  });
});
