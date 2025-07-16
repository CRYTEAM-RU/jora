import { Repository } from 'typeorm';
import { Grade } from './grade.entity';
export declare class GradeController {
    private readonly gradeRepo;
    constructor(gradeRepo: Repository<Grade>);
    findAll(): Promise<Grade[]>;
    findOne(id: string): Promise<Grade | null>;
    create(dto: Partial<Grade>): Promise<Grade>;
    update(id: string, dto: Partial<Grade>): Promise<Grade | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
