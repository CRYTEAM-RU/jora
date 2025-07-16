import { Repository } from 'typeorm';
import { ClassEntity } from './class.entity';
export declare class ClassController {
    private readonly classRepo;
    constructor(classRepo: Repository<ClassEntity>);
    findAll(): Promise<ClassEntity[]>;
    findOne(id: string): Promise<ClassEntity | null>;
    create(classEntity: Partial<ClassEntity>): Promise<ClassEntity>;
    update(id: string, classEntity: Partial<ClassEntity>): Promise<ClassEntity | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
