import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBookingDto): Promise<{
        id: number;
        status: import("@prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: Date;
        startTime: Date;
        endTime: Date;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        space: {
            name: string;
            id: number;
            capacity: number;
        };
    } & {
        id: number;
        status: import("@prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: Date;
        startTime: Date;
        endTime: Date;
    })[]>;
}
