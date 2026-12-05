import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private service;
    constructor(service: BookingsService);
    create(req: any, dto: CreateBookingDto): Promise<{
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
