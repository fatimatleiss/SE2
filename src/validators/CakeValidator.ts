export interface ICakeValidator {
  validate(json: any): void;
}

export class CakeValidator implements ICakeValidator {
  validate(json: any): void {
    if (typeof json !== "object" || json === null) {
      throw new Error("Input must be a valid object");
    }

    const requiredStringFields = [
      "type",
      "flavor",
      "filling",
      "frostingType",
      "frostingFlavor",
      "decorationType",
      "decorationColor",
      "shape",
      "allergies",
      "specialIngredients",
      "packagingType",
    ];

    const requiredNumberFields = ["size", "layers"];

    for (const field of requiredStringFields) {
      const value = json[field];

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

    for (const field of requiredNumberFields) {
      const value = json[field];

      if (value === undefined || value === null) {
        throw new Error(`Missing required field: ${field}`);
      }

      if (typeof value !== "number" || isNaN(value)) {
        throw new Error(`Invalid type for field: ${field}, expected number`);
      }

      if (field === "size" && (value <= 0 || value > 100)) {
        throw new Error("Size must be between 1 and 100");
      }

      if (field === "layers" && (value < 1 || value > 20)) {
        throw new Error("Layers must be between 1 and 20");
      }
    }

    if (json.customMessage !== undefined && json.customMessage !== null) {
      if (typeof json.customMessage !== "string") {
        throw new Error("Invalid type for field: customMessage, expected string");
      }

      if (json.customMessage.trim().length === 0) {
        throw new Error("Custom message cannot be empty or whitespace");
      }

      if (json.customMessage.length > 100) {
        throw new Error("Custom message too long, max length is 100");
      }
    }
  }
}
