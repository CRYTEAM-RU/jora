import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class AuthService {
    private readonly userRepo;
    private readonly jwtService;
    constructor(userRepo: Repository<User>, jwtService: JwtService);
    validateUser(username: string, pass: string): Promise<User | null>;
    login(username: string, password: string): Promise<{
        access_token: string;
    }>;
}
