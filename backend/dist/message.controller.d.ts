import { Repository } from 'typeorm';
import { Message } from './message.entity';
export declare class MessageController {
    private readonly messageRepo;
    constructor(messageRepo: Repository<Message>);
    findAll(req: any): Promise<Message[]>;
    findOne(id: string): Promise<Message | null>;
    create(dto: Partial<Message>): Promise<Message>;
    update(id: string, dto: Partial<Message>): Promise<Message | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
