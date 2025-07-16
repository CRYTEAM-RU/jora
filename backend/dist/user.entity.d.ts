import { ClassEntity } from './class.entity';
export type UserRole = 'student' | 'teacher' | 'parent';
export declare class User {
    id: number;
    username: string;
    password: string;
    role: UserRole;
    fullName?: string;
    email?: string;
    classEntity?: ClassEntity;
    parentId?: number;
    children?: User[];
    parent?: User;
    birthDate?: string;
    settings?: {
        theme?: 'light' | 'dark';
        [key: string]: any;
    };
}
