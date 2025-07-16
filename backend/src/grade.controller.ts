import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Grade } from './grade.entity';
import { JwtAuthGuard } from './auth.guard';

@Controller('grades')
@UseGuards(JwtAuthGuard)
export class GradeController {
  constructor(
    @InjectRepository(Grade)
    private readonly gradeRepo: Repository<Grade>,
  ) {}

  @Get()
  findAll() {
    return this.gradeRepo.find({ relations: ['student', 'teacher'] });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gradeRepo.findOne({ where: { id: Number(id) }, relations: ['student', 'teacher'] });
  }

  @Post()
  create(@Body() dto: Partial<Grade>) {
    return this.gradeRepo.save(this.gradeRepo.create(dto));
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: Partial<Grade>) {
    await this.gradeRepo.update(Number(id), dto);
    return this.gradeRepo.findOne({ where: { id: Number(id) }, relations: ['student', 'teacher'] });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gradeRepo.delete(Number(id));
  }
} 