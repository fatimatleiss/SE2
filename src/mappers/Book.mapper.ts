import { Book } from "../model/Book.model";
import { IMapper } from "./IMapper";
import { BookBuilder } from "../model/builders/Book.builder";
import { IBookValidator } from "../validators/BookValidator";

export class JsonBookMapper implements IMapper<any, Book> {
  constructor(private validator: IBookValidator) {}

  map(json: any): Book {
    this.validator.validate(json);

    return new BookBuilder()
      .setBookTitle(json.bookTitle)
      .setAuthor(json.author)
      .setGenre(json.genre)
      .setFormat(json.format)
      .setLanguage(json.language)
      .setPublisher(json.publisher)
      .setSpecialEdition(json.specialEdition)
      .setPackaging(json.packaging)
      .build();
  }

  reverseMap(book: Book): any {
    return {
      bookTitle: book.getBookTitle(),
      author: book.getAuthor(),
      genre: book.getGenre(),
      format: book.getFormat(),
      language: book.getLanguage(),
      publisher: book.getPublisher(),
      specialEdition: book.getSpecialEdition(),
      packaging: book.getPackaging(),
    };
  }
}
