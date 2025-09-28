import { BookBuilder } from "../src/model/builders/Book.builder";
import { Book } from "../src/model/Book.model";

jest.mock("../src/util/logger", () => ({
  error: jest.fn(),
}));

describe("BookBuilder", () => {
  const validProps = {
    bookTitle: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    genre: "Fantasy",
    format: "Hardcover",
    language: "English",
    publisher: "Bloomsbury",
    specialEdition: "First Edition",
    packaging: "Box",
  };

 beforeEach(() => {
    jest.clearAllMocks();// ℹ️ Note : clear mock calls before each test to avoid tests interfering with each other
  });

  it("should create a Book with all valid properties", () => {
    const book = new BookBuilder()
      .setBookTitle(validProps.bookTitle)
      .setAuthor(validProps.author)
      .setGenre(validProps.genre)
      .setFormat(validProps.format)
      .setLanguage(validProps.language)
      .setPublisher(validProps.publisher)
      .setSpecialEdition(validProps.specialEdition)
      .setPackaging(validProps.packaging)
      .build();

    expect(book).toBeInstanceOf(Book);
    expect(book.getBookTitle()).toBe(validProps.bookTitle);
    expect(book.getAuthor()).toBe(validProps.author);
    expect(book.getGenre()).toBe(validProps.genre);
    expect(book.getFormat()).toBe(validProps.format);
    expect(book.getLanguage()).toBe(validProps.language);
    expect(book.getPublisher()).toBe(validProps.publisher);
    expect(book.getSpecialEdition()).toBe(validProps.specialEdition);
    expect(book.getPackaging()).toBe(validProps.packaging);
  });

  it("should throw an error if a required property is missing", () => {
    const builder = new BookBuilder()
      .setAuthor(validProps.author)
      .setGenre(validProps.genre)
      .setFormat(validProps.format)
      .setLanguage(validProps.language)
      .setPublisher(validProps.publisher)
      .setSpecialEdition(validProps.specialEdition)
      .setPackaging(validProps.packaging);

    expect(() => builder.build()).toThrow("Missing required property");
  });

  it("should support method chaining", () => {
    const returned = new BookBuilder()
      .setBookTitle(validProps.bookTitle)
      .setAuthor(validProps.author);

    expect(returned).toBeInstanceOf(BookBuilder);
  });

  it("should allow chaining multiple setters and still build correctly", () => {
    const book = new BookBuilder()
      .setBookTitle(validProps.bookTitle)
      .setAuthor(validProps.author)
      .setGenre(validProps.genre)
      .setFormat(validProps.format)
      .setLanguage(validProps.language)
      .setPublisher(validProps.publisher)
      .setSpecialEdition(validProps.specialEdition)
      .setPackaging(validProps.packaging)
      .build();

    expect(book.getBookTitle()).toBe(validProps.bookTitle);
    expect(book.getAuthor()).toBe(validProps.author);
  });

    it("should throw if a required property is an empty string", () => {
  const builder = new BookBuilder()
    .setBookTitle("")
    .setAuthor(validProps.author)
    .setGenre(validProps.genre)
    .setFormat(validProps.format)
    .setLanguage(validProps.language)
    .setPublisher(validProps.publisher)
    .setSpecialEdition(validProps.specialEdition)
    .setPackaging(validProps.packaging);

  expect(() => builder.build()).toThrow("Missing required property");
});

  it("should build independent objects when builder is reused", () => {
    const builder = new BookBuilder()
      .setBookTitle(validProps.bookTitle)
      .setAuthor(validProps.author)
      .setGenre(validProps.genre)
      .setFormat(validProps.format)
      .setLanguage(validProps.language)
      .setPublisher(validProps.publisher)
      .setSpecialEdition(validProps.specialEdition)
      .setPackaging(validProps.packaging);

    const book1 = builder.build();

    builder.setBookTitle("Refactoring");
    const book2 = builder.build();

    expect(book1.getBookTitle()).toBe(validProps.bookTitle); // original unchanged
    expect(book2.getBookTitle()).toBe("Refactoring");        // new build reflects update
  });
});
