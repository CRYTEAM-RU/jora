import { ClassEntity } from './class.entity';
import { User } from './user.entity';
export declare class Homework {
    id: number;
    title: string;
    description: string;
    dueDate: string;
    classEntity: ClassEntity;
    teacher: User;
}
