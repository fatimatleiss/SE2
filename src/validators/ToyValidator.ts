export interface IToyValidator {
  validate(json: unknown): void;
}

export class ToyValidator implements IToyValidator {
  validate(json: unknown): void {
    if (typeof json !== "object" || json === null) {
      throw new Error("Input must be a valid object");
    }

    const obj = json as Record<string, unknown>;

    const requiredFields = [
      "Type",
      "AgeGroup",
      "Brand",
      "Material",
      "BatteryRequired",
      "Educational",
    ];

    for (const field of requiredFields) {
      const value = obj[field];

      if (value === undefined || value === null) {
        throw new Error(`Missing required field: ${field}`);
      }

      if (typeof value !== "string") {
        throw new Error(`Invalid type for field: ${field}, expected string`);
      }

      if (value.trim().length === 0) {
        throw new Error(`Field cannot be empty or whitespace: ${field}`);
      }

      if (value.length > 255) {
        throw new Error(`Field too long: ${field}, max length is 255`);
      }
    }
  }
}
