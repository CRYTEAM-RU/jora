import { RegistrationService } from './registration.service';
import { User } from './user.entity';
export declare class RegistrationController {
    private readonly registrationService;
    constructor(registrationService: RegistrationService);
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
