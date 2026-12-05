import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
export declare class BorrowRequestsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBorrowRequestDto): Promise<{
        id: number;
        bookId: number;
        status: import("@prisma/client").$Enums.BorrowStatus;
        bookTitle: string;
        bookAuthor: string;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        userId: number;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        bookId: number;
        status: import("@prisma/client").$Enums.BorrowStatus;
        bookTitle: string;
        bookAuthor: string;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        userId: number;
    }[]>;
    updateStatus(id: number, dto: UpdateBorrowRequestDto): Promise<{
        id: number;
        bookId: number;
        status: import("@prisma/client").$Enums.BorrowStatus;
        bookTitle: string;
        bookAuthor: string;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        userId: number;
    }>;
}
