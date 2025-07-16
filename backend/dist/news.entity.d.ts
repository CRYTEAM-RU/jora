import { User } from './user.entity';
import { School } from './school.entity';
import { ClassEntity } from './class.entity';
export declare class News {
    id: number;
    title: string;
    text: string;
    createdAt: Date;
    author: User;
    school?: School;
    classEntity?: ClassEntity;
}
