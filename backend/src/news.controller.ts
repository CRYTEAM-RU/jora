import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { News } from './news.entity';
import { JwtAuthGuard } from './auth.guard';

@Controller('news')
@UseGuards(JwtAuthGuard)
export class NewsController {
  constructor(
    @InjectRepository(News)
    private readonly newsRepo: Repository<News>,
  ) {}

  @Get()
  findAll() {
    return this.newsRepo.find({ relations: ['author', 'school', 'classEntity'], order: { createdAt: 'DESC' } });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.newsRepo.findOne({ where: { id: Number(id) }, relations: ['author', 'school', 'classEntity'] });
  }

  @Post()
  create(@Body() dto: Partial<News>) {
    return this.newsRepo.save(this.newsRepo.create(dto));
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: Partial<News>) {
    await this.newsRepo.update(Number(id), dto);
    return this.newsRepo.findOne({ where: { id: Number(id) }, relations: ['author', 'school', 'classEntity'] });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.newsRepo.delete(Number(id));
  }
} 