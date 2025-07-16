import { Repository } from 'typeorm';
import { RegistrationCode } from './registration-code.entity';
import { User } from './user.entity';
import { ClassEntity } from './class.entity';
export declare class RegistrationService {
    private readonly regCodeRepo;
    private readonly userRepo;
    private readonly classRepo;
    constructor(regCodeRepo: Repository<RegistrationCode>, userRepo: Repository<User>, classRepo: Repository<ClassEntity>);
    registerParent(dto: {
        code: string;
        fullName: string;
        email: string;
        password: string;
        children?: Array<{
            fullName: string;
            birthDate: string;
            classId: number;
        }>;
    }): Promise<User>;
    registerStudent(dto: {
        code: string;
        fullName: string;
        birthDate: string;
        parentId: number;
        classId: number;
        password: string;
    }): Promise<User>;
}
