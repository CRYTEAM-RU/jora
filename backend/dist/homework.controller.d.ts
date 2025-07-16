import { Repository } from 'typeorm';
import { Homework } from './homework.entity';
export declare class HomeworkController {
    private readonly homeworkRepo;
    constructor(homeworkRepo: Repository<Homework>);
    findAll(): Promise<Homework[]>;
    findOne(id: string): Promise<Homework | null>;
    create(dto: Partial<Homework>): Promise<Homework>;
    update(id: string, dto: Partial<Homework>): Promise<Homework | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
