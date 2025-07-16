import { School } from './school.entity';
import { User } from './user.entity';
export declare class ClassEntity {
    id: number;
    name: string;
    school: School;
    students: User[];
}
