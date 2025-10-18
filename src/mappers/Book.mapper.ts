import { Book } from "../model/Book.model";
import { IMapper } from "./IMapper";
import { BookBuilder } from "../model/builders/Book.builder";
import { IBookValidator } from "../validators/BookValidator";

export class JSONBookMapper implements IMapper<Record<string, unknown>, Book> {

    constructor(private validator: IBookValidator) {}

    map(data: Record<string, unknown>): Book {
        this.validator.validate(data);

        return new BookBuilder()
            .setBookTitle(String(data.bookTitle))
            .setAuthor(String(data.author))
            .setGenre(String(data.genre))
            .setFormat(String(data.format))
            .setLanguage(String(data.language))
            .setPublisher(String(data.publisher))
            .setSpecialEdition(String(data.specialEdition))
            .setPackaging(String(data.packaging))
            .build();
    }

    reverseMap(book: Book): Record<string, unknown> {
        return {
            bookTitle: book.getBookTitle(),
            author: book.getAuthor(),
            genre: book.getGenre(),
            format: book.getFormat(),
            language: book.getLanguage(),
            publisher: book.getPublisher(),
            specialEdition: book.getSpecialEdition(),
            packaging: book.getPackaging()
        };
    }
}
