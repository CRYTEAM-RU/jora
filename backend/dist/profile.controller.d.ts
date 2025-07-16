import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class ProfileController {
    private readonly userRepo;
    constructor(userRepo: Repository<User>);
    getProfile(req: any): Promise<{
        id: number;
        username: string;
        role: import("./user.entity").UserRole;
        fullName?: string;
        email?: string;
        classEntity?: import("./class.entity").ClassEntity;
        parentId?: number;
        children?: User[];
        parent?: User;
        birthDate?: string;
        settings?: {
            theme?: "light" | "dark";
            [key: string]: any;
        };
    } | null>;
    updateProfile(req: any, dto: Partial<User>): Promise<{
        id: number;
        username: string;
        role: import("./user.entity").UserRole;
        fullName?: string;
        email?: string;
        classEntity?: import("./class.entity").ClassEntity;
        parentId?: number;
        children?: User[];
        parent?: User;
        birthDate?: string;
        settings?: {
            theme?: "light" | "dark";
            [key: string]: any;
        };
    } | null>;
    updateTheme(req: any, dto: {
        theme: 'light' | 'dark';
    }): Promise<{
        id: number;
        username: string;
        role: import("./user.entity").UserRole;
        fullName?: string;
        email?: string;
        classEntity?: import("./class.entity").ClassEntity;
        parentId?: number;
        children?: User[];
        parent?: User;
        birthDate?: string;
        settings?: {
            theme?: "light" | "dark";
            [key: string]: any;
        };
    } | null>;
}
