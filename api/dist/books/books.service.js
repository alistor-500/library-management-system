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
exports.BooksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let BooksService = class BooksService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async ensureGenreExists(genreId) {
        const genre = await this.prisma.genre.findUnique({ where: { id: genreId } });
        if (!genre) {
            throw new common_1.BadRequestException(`Genre ${genreId} does not exist`);
        }
    }
    async create(dto) {
        await this.ensureGenreExists(dto.genreId);
        try {
            return await this.prisma.book.create({
                data: dto,
                include: { genre: true },
            });
        }
        catch (err) {
            if (err?.code === 'P2002') {
                throw new common_1.ConflictException('A book with that ISBN already exists');
            }
            throw err;
        }
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 10;
        const skip = (page - 1) * limit;
        const where = {};
        if (query.genreId !== undefined) {
            where.genreId = query.genreId;
        }
        if (query.search && query.search.trim().length > 0) {
            const term = query.search.trim();
            where.OR = [
                { title: { contains: term, mode: 'insensitive' } },
                { author: { contains: term, mode: 'insensitive' } },
            ];
        }
        const [items, total] = await Promise.all([
            this.prisma.book.findMany({
                where,
                skip,
                take: limit,
                include: { genre: true },
                orderBy: { id: 'asc' },
            }),
            this.prisma.book.count({ where }),
        ]);
        return {
            data: items,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findOne(id) {
        const book = await this.prisma.book.findUnique({
            where: { id },
            include: { genre: true },
        });
        if (!book) {
            throw new common_1.NotFoundException(`Book ${id} not found`);
        }
        return book;
    }
    async update(id, dto) {
        await this.findOne(id);
        if (dto.genreId !== undefined) {
            await this.ensureGenreExists(dto.genreId);
        }
        try {
            return await this.prisma.book.update({
                where: { id },
                data: dto,
                include: { genre: true },
            });
        }
        catch (err) {
            if (err?.code === 'P2002') {
                throw new common_1.ConflictException('A book with that ISBN already exists');
            }
            throw err;
        }
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.book.delete({
            where: { id },
            include: { genre: true },
        });
    }
};
exports.BooksService = BooksService;
exports.BooksService = BooksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BooksService);
//# sourceMappingURL=books.service.js.map