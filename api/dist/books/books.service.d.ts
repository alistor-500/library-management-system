import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { QueryBooksDto } from './dto/query-books.dto';
export declare class BooksService {
    private prisma;
    constructor(prisma: PrismaService);
    private ensureGenreExists;
    create(dto: CreateBookDto): Promise<{
        genre: {
            name: string;
            id: number;
        };
    } & {
        id: number;
        genreId: number;
        title: string;
        author: string;
        isbn: string | null;
        publishedYear: number | null;
        copiesAvailable: number;
    }>;
    findAll(query: QueryBooksDto): Promise<{
        data: ({
            genre: {
                name: string;
                id: number;
            };
        } & {
            id: number;
            genreId: number;
            title: string;
            author: string;
            isbn: string | null;
            publishedYear: number | null;
            copiesAvailable: number;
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
            name: string;
            id: number;
        };
    } & {
        id: number;
        genreId: number;
        title: string;
        author: string;
        isbn: string | null;
        publishedYear: number | null;
        copiesAvailable: number;
    }>;
    update(id: number, dto: UpdateBookDto): Promise<{
        genre: {
            name: string;
            id: number;
        };
    } & {
        id: number;
        genreId: number;
        title: string;
        author: string;
        isbn: string | null;
        publishedYear: number | null;
        copiesAvailable: number;
    }>;
    remove(id: number): Promise<{
        genre: {
            name: string;
            id: number;
        };
    } & {
        id: number;
        genreId: number;
        title: string;
        author: string;
        isbn: string | null;
        publishedYear: number | null;
        copiesAvailable: number;
    }>;
}
