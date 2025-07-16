import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards, Req } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClassEntity } from './class.entity';
import { JwtAuthGuard, Roles, RolesGuard } from './auth.guard';

@Controller('classes')
export class ClassController {
  constructor(
    @InjectRepository(ClassEntity)
    private readonly classRepo: Repository<ClassEntity>,
  ) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get()
  @Roles('admin', 'superadmin', 'teacher')
  findAll() {
    return this.classRepo.find({ relations: ['school'] });
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get(':id')
  @Roles('admin', 'superadmin', 'teacher')
  findOne(@Param('id') id: string) {
    return this.classRepo.findOne({ where: { id: Number(id) }, relations: ['school'] });
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get('my')
  @Roles('teacher')
  async getMyClasses(@Req() req) {
    // Найти все классы, где есть хотя бы одно домашнее задание/урок, созданное этим учителем
    const teacherId = req.user.userId || req.user.sub;
    // Получаем id классов, где есть уроки этого учителя
    const homeworkRepo = this.classRepo.manager.getRepository('Homework');
    const homeworks = await homeworkRepo.find({ where: { teacher: { id: teacherId } }, relations: ['classEntity'] });
    const classIds = [...new Set(homeworks.map(hw => hw.classEntity.id))];
    if (!classIds.length) return [];
    return this.classRepo.findByIds(classIds);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post()
  @Roles('admin', 'superadmin')
  create(@Body() classEntity: Partial<ClassEntity>) {
    return this.classRepo.save(this.classRepo.create(classEntity));
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Put(':id')
  @Roles('admin', 'superadmin')
  async update(@Param('id') id: string, @Body() classEntity: Partial<ClassEntity>) {
    await this.classRepo.update(Number(id), classEntity);
    return this.classRepo.findOne({ where: { id: Number(id) }, relations: ['school'] });
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  @Roles('admin', 'superadmin')
  remove(@Param('id') id: string) {
    return this.classRepo.delete(Number(id));
  }
} 