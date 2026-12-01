import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { QueryBooksDto } from './dto/query-books.dto';
export declare class BooksController {
    private booksService;
    constructor(booksService: BooksService);
    create(dto: CreateBookDto): Promise<{
        genre: {
            id: number;
            name: string;
        };
    } & {
        title: string;
        author: string;
        isbn: string | null;
        publishedYear: number | null;
        copiesAvailable: number;
        id: number;
        genreId: number;
    }>;
    findAll(query: QueryBooksDto): Promise<{
        data: ({
            genre: {
                id: number;
                name: string;
            };
        } & {
            title: string;
            author: string;
            isbn: string | null;
            publishedYear: number | null;
            copiesAvailable: number;
            id: number;
            genreId: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: number): Promise<{
        genre: {
            id: number;
            name: string;
        };
    } & {
        title: string;
        author: string;
        isbn: string | null;
        publishedYear: number | null;
        copiesAvailable: number;
        id: number;
        genreId: number;
    }>;
    update(id: number, dto: UpdateBookDto): Promise<{
        genre: {
            id: number;
            name: string;
        };
    } & {
        title: string;
        author: string;
        isbn: string | null;
        publishedYear: number | null;
        copiesAvailable: number;
        id: number;
        genreId: number;
    }>;
    remove(id: number): Promise<{
        genre: {
            id: number;
            name: string;
        };
    } & {
        title: string;
        author: string;
        isbn: string | null;
        publishedYear: number | null;
        copiesAvailable: number;
        id: number;
        genreId: number;
    }>;
}
