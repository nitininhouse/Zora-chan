import type { FormData } from "@/types/FormData";
import type { Errors } from "@/types/Errors";

/**
 * Validates the coin mint form and returns a map of field errors.
 * An empty object means the form is valid.
 */
export function validateMintForm(formData: FormData, hasArtwork: boolean): Errors {
  const errors: Errors = {};

  if (!formData.name.trim()) {
    errors.name = 'Character name is required';
  }

  if (!formData.symbol.trim()) {
    errors.symbol = 'Symbol is required';
  } else if (!/^[A-Z]{3,6}$/.test(formData.symbol)) {
    errors.symbol = 'Symbol must be 3-6 uppercase letters';
  }

  if (!formData.description.trim()) {
    errors.description = 'Character description is required';
  }

  if (!formData.payoutRecipient.trim()) {
    errors.payoutRecipient = 'Payout recipient address is required';
  }

  if (!hasArtwork) {
    errors.artwork = 'Character artwork is required';
  }

  return errors;
}
