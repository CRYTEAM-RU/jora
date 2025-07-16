import { School } from './school.entity';
import { ClassEntity } from './class.entity';
export type RegistrationRole = 'student' | 'parent';
export declare class RegistrationCode {
    id: number;
    code: string;
    role: RegistrationRole;
    school: School;
    classEntity?: ClassEntity;
    used: boolean;
    expiresAt?: Date;
}
