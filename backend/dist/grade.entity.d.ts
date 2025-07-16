import { User } from './user.entity';
export declare class Grade {
    id: number;
    student: User;
    teacher: User;
    subject: string;
    value: string;
    date: string;
    comment?: string;
}
