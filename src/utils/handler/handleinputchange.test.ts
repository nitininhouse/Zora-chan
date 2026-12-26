import { describe, it, expect, vi } from "vitest";
import { handleInputChange } from "@/utils/handler/handleinputchange";
import type { FormData } from "@/types/FormData";
import type { Errors } from "@/types/Errors";

const initialForm: FormData = {
  name: "Zora-chan",
  symbol: "ZORA",
  description: "desc",
  storyArc: "",
  stats: [],
  links: [],
  payoutRecipient: "",
  platformReferrer: "",
  initialPurchaseAmount: "0.01",
};

function applyUpdater<T>(updater: React.SetStateAction<T>, prev: T): T {
  return typeof updater === "function" ? (updater as (p: T) => T)(prev) : updater;
}

describe("handleInputChange", () => {
  it("updates only the targeted field", () => {
    const setFormData = vi.fn();
    const setErrors = vi.fn();

    handleInputChange("name", "New name", setFormData, {}, setErrors);

    expect(setFormData).toHaveBeenCalledTimes(1);
    const next = applyUpdater(setFormData.mock.calls[0][0], initialForm);
    expect(next.name).toBe("New name");
    expect(next.symbol).toBe(initialForm.symbol);
    expect(next.initialPurchaseAmount).toBe(initialForm.initialPurchaseAmount);
  });

  it("clears an existing error for the edited field", () => {
    const setFormData = vi.fn();
    const setErrors = vi.fn();
    const errors: Errors = { name: "Character name is required", symbol: "bad symbol" };

    handleInputChange("name", "Fixed", setFormData, errors, setErrors);

    expect(setErrors).toHaveBeenCalledTimes(1);
    const next = applyUpdater(setErrors.mock.calls[0][0], errors);
    expect(next.name).toBeNull();
    expect(next.symbol).toBe("bad symbol");
  });

  it("does not touch errors when the field has none", () => {
    const setFormData = vi.fn();
    const setErrors = vi.fn();

    handleInputChange("description", "text", setFormData, { symbol: "bad" }, setErrors);

    expect(setErrors).not.toHaveBeenCalled();
  });

  it("does not touch errors when the field error is already null", () => {
    const setFormData = vi.fn();
    const setErrors = vi.fn();

    handleInputChange("name", "text", setFormData, { name: null }, setErrors);

    expect(setErrors).not.toHaveBeenCalled();
  });

  it("preserves unrelated form entries such as stats and links", () => {
    const setFormData = vi.fn();
    const form: FormData = {
      ...initialForm,
      stats: [{ name: "Power Level", value: "9000" }],
      links: [{ platform: "Twitter", url: "https://x.com/zora" }],
    };

    handleInputChange("symbol", "CHAN", setFormData, {}, vi.fn());

    const next = applyUpdater(setFormData.mock.calls[0][0], form);
    expect(next.stats).toEqual(form.stats);
    expect(next.links).toEqual(form.links);
    expect(next.symbol).toBe("CHAN");
  });
});
