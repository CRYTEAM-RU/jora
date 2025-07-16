import { ClassEntity } from './class.entity';
export declare class School {
    id: number;
    name: string;
    address?: string;
    classes: ClassEntity[];
}
