import { Repository } from 'typeorm';
import { School } from './school.entity';
export declare class SchoolController {
    private readonly schoolRepo;
    constructor(schoolRepo: Repository<School>);
    findAll(): Promise<School[]>;
    findOne(id: string): Promise<School | null>;
    create(school: Partial<School>): Promise<School>;
    update(id: string, school: Partial<School>): Promise<School | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
