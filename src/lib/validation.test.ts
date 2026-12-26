import { describe, it, expect } from "vitest";
import { validateMintForm } from "@/lib/validation";
import type { FormData } from "@/types/FormData";

const validForm: FormData = {
  name: "Zora-chan",
  symbol: "ZORA",
  description: "A manga-inspired coin mascot",
  storyArc: "Origin story",
  stats: [{ name: "Power Level", value: "9000" }],
  links: [{ platform: "Twitter", url: "https://x.com/zora" }],
  payoutRecipient: "0x5e441621808217AcAEeb41E780a59abF9a855206",
  platformReferrer: "",
  initialPurchaseAmount: "0.01",
};

describe("validateMintForm", () => {
  it("returns no errors for a valid form with artwork", () => {
    expect(validateMintForm(validForm, true)).toEqual({});
  });

  it("requires a name", () => {
    const errors = validateMintForm({ ...validForm, name: "" }, true);
    expect(errors.name).toBe("Character name is required");
  });

  it("rejects a whitespace-only name", () => {
    const errors = validateMintForm({ ...validForm, name: "   " }, true);
    expect(errors.name).toBe("Character name is required");
  });

  it("requires a symbol", () => {
    const errors = validateMintForm({ ...validForm, symbol: "" }, true);
    expect(errors.symbol).toBe("Symbol is required");
  });

  it("treats a whitespace-only symbol as missing", () => {
    const errors = validateMintForm({ ...validForm, symbol: "  " }, true);
    expect(errors.symbol).toBe("Symbol is required");
  });

  it.each(["AB", "ABCDEFG", "zora", "Zor4", "ZO RA"])(
    "rejects invalid symbol %j",
    (symbol) => {
      const errors = validateMintForm({ ...validForm, symbol }, true);
      expect(errors.symbol).toBe("Symbol must be 3-6 uppercase letters");
    }
  );

  it.each(["ABC", "ABCDEF"])("accepts boundary-length symbol %j", (symbol) => {
    expect(validateMintForm({ ...validForm, symbol }, true)).toEqual({});
  });

  it("requires a description", () => {
    const errors = validateMintForm({ ...validForm, description: " " }, true);
    expect(errors.description).toBe("Character description is required");
  });

  it("requires a payout recipient", () => {
    const errors = validateMintForm({ ...validForm, payoutRecipient: "" }, true);
    expect(errors.payoutRecipient).toBe("Payout recipient address is required");
  });

  it("requires artwork", () => {
    const errors = validateMintForm(validForm, false);
    expect(errors.artwork).toBe("Character artwork is required");
  });

  it("reports every missing field at once", () => {
    const empty: FormData = {
      ...validForm,
      name: "",
      symbol: "",
      description: "",
      payoutRecipient: "",
    };
    expect(Object.keys(validateMintForm(empty, false)).sort()).toEqual([
      "artwork",
      "description",
      "name",
      "payoutRecipient",
      "symbol",
    ]);
  });

  it("does not require optional fields", () => {
    const errors = validateMintForm(
      { ...validForm, storyArc: "", stats: [], links: [], platformReferrer: "", initialPurchaseAmount: "" },
      true
    );
    expect(errors).toEqual({});
  });
});
