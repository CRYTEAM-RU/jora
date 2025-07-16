import { ClassEntity } from './class.entity';
import { User } from './user.entity';
export declare class Schedule {
    id: number;
    date: string;
    classEntity: ClassEntity;
    subject: string;
    teacher: User;
    startTime: string;
    endTime: string;
    room?: string;
}
