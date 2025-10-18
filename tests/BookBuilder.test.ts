import { BookBuilder } from "../src/model/builders/Book.builder";
import { Book } from "../src/model/Book.model";

describe("BookBuilder", () => {
  const props = {
    bookTitle: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Novel",
    format: "Hardcover",
    language: "English",
    publisher: "Scribner",
    specialEdition: "Anniversary Edition",
    packaging: "Box Set",
  };

  it("should create a new builder using the static newBuilder method", () => {
    const builder = BookBuilder.newBuilder();
    expect(builder).toBeInstanceOf(BookBuilder);
  });

  it("should build a Book with all properties set", () => {
    const book = new BookBuilder()
      .setBookTitle(props.bookTitle)
      .setAuthor(props.author)
      .setGenre(props.genre)
      .setFormat(props.format)
      .setLanguage(props.language)
      .setPublisher(props.publisher)
      .setSpecialEdition(props.specialEdition)
      .setPackaging(props.packaging)
      .build();

    expect(book).toBeInstanceOf(Book);
    expect(book.getBookTitle()).toBe(props.bookTitle);
    expect(book.getAuthor()).toBe(props.author);
    expect(book.getGenre()).toBe(props.genre);
    expect(book.getFormat()).toBe(props.format);
    expect(book.getLanguage()).toBe(props.language);
    expect(book.getPublisher()).toBe(props.publisher);
    expect(book.getSpecialEdition()).toBe(props.specialEdition);
    expect(book.getPackaging()).toBe(props.packaging);
  });

  it("should allow building a Book with partial properties", () => {
    const book = new BookBuilder()
      .setBookTitle("1984")
      .setAuthor("George Orwell")
      .build();

    expect(book).toBeInstanceOf(Book);
    expect(book.getBookTitle()).toBe("1984");
    expect(book.getAuthor()).toBe("George Orwell");
    expect(book.getGenre()).toBeUndefined();
    expect(book.getFormat()).toBeUndefined();
    expect(book.getLanguage()).toBeUndefined();
    expect(book.getPublisher()).toBeUndefined();
    expect(book.getSpecialEdition()).toBeUndefined();
    expect(book.getPackaging()).toBeUndefined();
  });

  it("should support method chaining for all setters", () => {
    const builder = new BookBuilder();
    const chained = builder
      .setBookTitle("Chain Title")
      .setAuthor("Chain Author")
      .setGenre("Chain Genre")
      .setFormat("Chain Format")
      .setLanguage("Chain Language")
      .setPublisher("Chain Publisher")
      .setSpecialEdition("Chain Edition")
      .setPackaging("Chain Packaging");
    expect(chained).toBeInstanceOf(BookBuilder);
  });

  it("should build even if no properties are set", () => {
    const book = new BookBuilder().build();
    expect(book).toBeInstanceOf(Book);
    expect(book.getBookTitle()).toBeUndefined();
    expect(book.getAuthor()).toBeUndefined();
  });

  it("should allow empty or unusual values", () => {
    const book = new BookBuilder()
      .setBookTitle("")
      .setAuthor(" ")
      .setGenre("123")
      .build();

    expect(book.getBookTitle()).toBe("");
    expect(book.getAuthor()).toBe(" ");
    expect(book.getGenre()).toBe("123");
  });
});
