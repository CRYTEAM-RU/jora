import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards, Req } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Homework } from './homework.entity';
import { JwtAuthGuard, Roles, RolesGuard } from './auth.guard';

@Controller('homework')
@UseGuards(JwtAuthGuard, RolesGuard)
export class HomeworkController {
  constructor(
    @InjectRepository(Homework)
    private readonly homeworkRepo: Repository<Homework>,
  ) {}

  @Get()
  @Roles('admin', 'superadmin')
  findAll() {
    return this.homeworkRepo.find({ relations: ['classEntity', 'teacher'] });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.homeworkRepo.findOne({ where: { id: Number(id) }, relations: ['classEntity', 'teacher'] });
  }

  @Get('by-class/:classId')
  @Roles('teacher')
  async getByClass(@Param('classId') classId: string, @Req() req) {
    const teacherId = req.user.userId || req.user.sub;
    return this.homeworkRepo.find({
      where: { classEntity: { id: Number(classId) }, teacher: { id: teacherId } },
      relations: ['classEntity', 'teacher'],
    });
  }

  @Post()
  @Roles('teacher', 'admin', 'superadmin')
  create(@Body() dto: Partial<Homework>) {
    return this.homeworkRepo.save(this.homeworkRepo.create(dto));
  }

  @Put(':id')
  @Roles('teacher', 'admin', 'superadmin')
  async update(@Param('id') id: string, @Body() dto: Partial<Homework>) {
    await this.homeworkRepo.update(Number(id), dto);
    return this.homeworkRepo.findOne({ where: { id: Number(id) }, relations: ['classEntity', 'teacher'] });
  }

  @Delete(':id')
  @Roles('teacher', 'admin', 'superadmin')
  remove(@Param('id') id: string) {
    return this.homeworkRepo.delete(Number(id));
  }
} 