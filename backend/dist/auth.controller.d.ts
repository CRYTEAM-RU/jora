import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: {
        username: string;
        password: string;
    }): Promise<{
        access_token: string;
    }>;
}
