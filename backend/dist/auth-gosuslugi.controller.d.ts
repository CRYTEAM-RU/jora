import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from './user.entity';
export declare class AuthGosuslugiController {
    private readonly userRepo;
    private readonly jwtService;
    constructor(userRepo: Repository<User>, jwtService: JwtService);
    gosuslugiCallback(dto: {
        snils: string;
        fullName: string;
        email?: string;
        birthDate?: string;
        schoolName?: string;
    }): Promise<{
        access_token: string;
        user: {
            id: number;
            fullName: string | undefined;
            role: import("./user.entity").UserRole;
        };
    }>;
}
