export interface IToyValidator {
  validate(json: any): void;
}

export class ToyValidator implements IToyValidator {
  validate(json: any): void {
    if (typeof json !== "object" || json === null) {
      throw new Error("Input must be a valid object");
    }

    const requiredFields = [
      "type",
      "ageGroup",
      "brand",
      "material",
      "batteryRequired",
      "educational",
    ];

    for (const field of requiredFields) {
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

    if (json.customNote !== undefined && json.customNote !== null) {
      if (typeof json.customNote !== "string") {
        throw new Error("Invalid type for field: customNote, expected string");
      }
      if (json.customNote.trim().length === 0) {
        throw new Error("customNote cannot be empty or whitespace");
      }
      if (json.customNote.length > 100) {
        throw new Error("customNote too long, max length is 100");
      }
    }
  }
}
