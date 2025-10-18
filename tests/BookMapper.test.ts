import { JSONBookMapper } from "../src/mappers/Book.mapper";
import { BookBuilder } from "../src/model/builders/Book.builder";
import { Book } from "../src/model/Book.model";
import { IBookValidator } from "../src/validators/BookValidator";

describe("JSONBookMapper - Comprehensive Tests", () => {
  let validatorMock: IBookValidator;
  let mapper: JSONBookMapper;

  beforeEach(() => {
    validatorMock = { validate: jest.fn() };
    mapper = new JSONBookMapper(validatorMock);
  });

  const validJson: Record<string, unknown> = {
    bookTitle: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    format: "Hardcover",
    language: "English",
    publisher: "Secker & Warburg",
    specialEdition: "Yes",
    packaging: "Boxed"
  };

  it("should map JSON to Book correctly", () => {
    const book: Book = mapper.map(validJson);

    expect(validatorMock.validate).toHaveBeenCalledWith(validJson);
    expect(book.getBookTitle()).toBe("1984");
    expect(book.getAuthor()).toBe("George Orwell");
    expect(book.getGenre()).toBe("Dystopian");
    expect(book.getFormat()).toBe("Hardcover");
    expect(book.getLanguage()).toBe("English");
    expect(book.getPublisher()).toBe("Secker & Warburg");
    expect(book.getSpecialEdition()).toBe("Yes");
    expect(book.getPackaging()).toBe("Boxed");
  });

  it("should reverse map Book to JSON correctly", () => {
    const book: Book = new BookBuilder()
      .setBookTitle("The Hobbit")
      .setAuthor("J.R.R. Tolkien")
      .setGenre("Fantasy")
      .setFormat("Paperback")
      .setLanguage("English")
      .setPublisher("Allen & Unwin")
      .setSpecialEdition("No")
      .setPackaging("Standard")
      .build();

    const json = mapper.reverseMap(book);

    expect(json).toEqual({
      bookTitle: "The Hobbit",
      author: "J.R.R. Tolkien",
      genre: "Fantasy",
      format: "Paperback",
      language: "English",
      publisher: "Allen & Unwin",
      specialEdition: "No",
      packaging: "Standard"
    });
  });

  it("should call validator and propagate its errors", () => {
    const invalidJson: Record<string, unknown> = { invalid: "data" };
    (validatorMock.validate as jest.Mock).mockImplementation(() => {
      throw new Error("Invalid JSON");
    });

    expect(() => mapper.map(invalidJson)).toThrow("Invalid JSON");
  });

  it("should ignore extra fields in JSON", () => {
    const json = { ...validJson, extraField: "ignored" };
    const book = mapper.map(json);

    expect(book.getBookTitle()).toBe(validJson.bookTitle);
    expect(book.getAuthor()).toBe(validJson.author);
    expect(book.getGenre()).toBe(validJson.genre);
    expect(book.getFormat()).toBe(validJson.format);
    expect(book.getLanguage()).toBe(validJson.language);
    expect(book.getPublisher()).toBe(validJson.publisher);
    expect(book.getSpecialEdition()).toBe(validJson.specialEdition);
    expect(book.getPackaging()).toBe(validJson.packaging);
  });
});
