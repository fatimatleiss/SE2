export interface IBookValidator {
  validate(json: unknown): void;
}

export class BookValidator implements IBookValidator {
  validate(json: unknown): void {
    if (typeof json !== "object" || json === null) {
      throw new Error("Input must be a valid object");
    }

    const obj = json as Record<string, unknown>;

    const requiredFields = [
      "bookTitle",
      "author",
      "genre",
      "format",
      "language",
      "publisher",
      "specialEdition",
      "packaging",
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

    const customNote = obj["customNote"];
    if (customNote !== undefined && customNote !== null) {
      if (typeof customNote !== "string") {
        throw new Error(
          "Invalid type for field: customNote, expected string"
        );
      }

      if (customNote.trim().length === 0) {
        throw new Error("customNote cannot be empty or whitespace");
      }

      if (customNote.length > 100) {
        throw new Error("customNote too long, max length is 100");
      }
    }
  }
}
