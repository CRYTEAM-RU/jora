import { Repository } from 'typeorm';
import { Schedule } from './schedule.entity';
export declare class ScheduleController {
    private readonly scheduleRepo;
    constructor(scheduleRepo: Repository<Schedule>);
    findAll(): Promise<Schedule[]>;
    findOne(id: string): Promise<Schedule | null>;
    create(dto: Partial<Schedule>): Promise<Schedule>;
    update(id: string, dto: Partial<Schedule>): Promise<Schedule | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
