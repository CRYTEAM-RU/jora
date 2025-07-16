import { Repository } from 'typeorm';
import { News } from './news.entity';
export declare class NewsController {
    private readonly newsRepo;
    constructor(newsRepo: Repository<News>);
    findAll(): Promise<News[]>;
    findOne(id: string): Promise<News | null>;
    create(dto: Partial<News>): Promise<News>;
    update(id: string, dto: Partial<News>): Promise<News | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
