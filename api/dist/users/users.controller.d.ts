import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    create(dto: CreateUserDto): Promise<{
        name: string;
        id: number;
        email: string;
        role: import("@prisma/client").$Enums.Role;
        password: string;
        createdAt: Date;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        name: string;
        id: number;
        email: string;
        role: import("@prisma/client").$Enums.Role;
        password: string;
        createdAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        name: string;
        id: number;
        email: string;
        role: import("@prisma/client").$Enums.Role;
        password: string;
        createdAt: Date;
    }>;
    update(id: number, dto: UpdateUserDto): Promise<{
        name: string;
        id: number;
        email: string;
        role: import("@prisma/client").$Enums.Role;
        password: string;
        createdAt: Date;
    }>;
    remove(id: number): Promise<{
        name: string;
        id: number;
        email: string;
        role: import("@prisma/client").$Enums.Role;
        password: string;
        createdAt: Date;
    }>;
}
