import { Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });
    if (!book) throw new NotFoundException('Book not found');

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      orderBy: { requestDate: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });
    if (!request) throw new NotFoundException('Borrow request not found');

    const data: {
      status: BorrowStatus;
      dueDate?: Date;
      returnDate?: Date;
      fineAmount?: number;
    } = { status: dto.status };

    // The loan clock starts when the book is handed over
    if (dto.status === BorrowStatus.BORROWED) {
      const due = new Date();
      due.setDate(due.getDate() + 14);
      data.dueDate = due;
    }

    // Fine is always calculated here on the server, never taken from the client
    if (dto.status === BorrowStatus.RETURNED) {
      const returnDate = new Date();
      data.returnDate = returnDate;
      data.fineAmount = request.dueDate
        ? calculateFine(request.dueDate, returnDate)
        : 0;
    }

    return this.prisma.borrowRequest.update({ where: { id }, data });
  }
}