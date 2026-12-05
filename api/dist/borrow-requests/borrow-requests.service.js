"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowRequestsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const fine_calculator_1 = require("./fine-calculator");
let BorrowRequestsService = class BorrowRequestsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const book = await this.prisma.book.findUnique({
            where: { id: dto.bookId },
        });
        if (!book)
            throw new common_1.NotFoundException('Book not found');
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
    async updateStatus(id, dto) {
        const request = await this.prisma.borrowRequest.findUnique({
            where: { id },
        });
        if (!request)
            throw new common_1.NotFoundException('Borrow request not found');
        const data = { status: dto.status };
        if (dto.status === client_1.BorrowStatus.BORROWED) {
            const due = new Date();
            due.setDate(due.getDate() + 14);
            data.dueDate = due;
        }
        if (dto.status === client_1.BorrowStatus.RETURNED) {
            const returnDate = new Date();
            data.returnDate = returnDate;
            data.fineAmount = request.dueDate
                ? (0, fine_calculator_1.calculateFine)(request.dueDate, returnDate)
                : 0;
        }
        return this.prisma.borrowRequest.update({ where: { id }, data });
    }
};
exports.BorrowRequestsService = BorrowRequestsService;
exports.BorrowRequestsService = BorrowRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowRequestsService);
//# sourceMappingURL=borrow-requests.service.js.map