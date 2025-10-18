export interface ICakeValidator {
  validate(row: string[]): void;
}

enum CakeField {
  Type = 1,
  Flavor = 2,
  Filling = 3,
  Size = 4,
  Layers = 5,
  FrostingType = 6,
  FrostingFlavor = 7,
  DecorationType = 8,
  DecorationColor = 9,
  CustomMessage = 10,
  Shape = 11,
  Allergies = 12,
  SpecialIngredients = 13,
  PackagingType = 14,
}

export class CakeValidator implements ICakeValidator {
  validate(row: string[]): void {
    if (!Array.isArray(row)) {
      throw new Error("Input must be an array");
    }
    if (row.length < 15) {
      throw new Error("CSV row must have at least 15 columns");
    }

    const requiredStringFields = [
      CakeField.Type,
      CakeField.Flavor,
      CakeField.Filling,
      CakeField.FrostingType,
      CakeField.FrostingFlavor,
      CakeField.DecorationType,
      CakeField.DecorationColor,
      CakeField.Shape,
      CakeField.Allergies,
      CakeField.SpecialIngredients,
      CakeField.PackagingType,
    ];

    const requiredNumberFields = [
      CakeField.Size,
      CakeField.Layers,
    ];

    for (const idx of requiredStringFields) {
      const value = row[idx];
      if (value === undefined || value === null) {
        throw new Error(`Missing required field: ${CakeField[idx]}`);
      }
      if (typeof value !== "string") {
        throw new Error(`Invalid type for ${CakeField[idx]}, expected string`);
      }
      if (value.trim().length === 0) {
        throw new Error(`Field ${CakeField[idx]} cannot be empty or whitespace`);
      }
      if (value.length > 255) {
        throw new Error(`Field ${CakeField[idx]} too long, max length is 255`);
      }
    }

    for (const idx of requiredNumberFields) {
      const value = row[idx];
      if (value === undefined || value === null) {
        throw new Error(`Missing required field: ${CakeField[idx]}`);
      }
      const num = Number(value);
      if (isNaN(num)) {
        throw new Error(`Invalid number for ${CakeField[idx]}`);
      }
      if (idx === CakeField.Size && (num <= 0 || num > 100)) {
        throw new Error("Size must be between 1 and 100");
      }
      if (idx === CakeField.Layers && (num < 1 || num > 20)) {
        throw new Error("Layers must be between 1 and 20");
      }
    }

const customMessage = row[10]; 

if (customMessage !== undefined && customMessage !== null) {
  if (typeof customMessage !== "string") {
    throw new Error("Custom message must be a string");
  }

  if (customMessage.trim().length > 0 && customMessage.length > 100) {
    throw new Error("Custom message too long, max length is 100");
  }
}
  }
} 