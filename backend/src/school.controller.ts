import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { School } from './school.entity';
import { JwtAuthGuard, Roles, RolesGuard } from './auth.guard';

@Controller('schools')
export class SchoolController {
  constructor(
    @InjectRepository(School)
    private readonly schoolRepo: Repository<School>,
  ) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get()
  @Roles('admin', 'superadmin', 'teacher')
  findAll() {
    return this.schoolRepo.find();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get(':id')
  @Roles('admin', 'superadmin', 'teacher')
  findOne(@Param('id') id: string) {
    return this.schoolRepo.findOne({ where: { id: Number(id) } });
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post()
  @Roles('superadmin')
  create(@Body() school: Partial<School>) {
    return this.schoolRepo.save(this.schoolRepo.create(school));
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Put(':id')
  @Roles('superadmin')
  async update(@Param('id') id: string, @Body() school: Partial<School>) {
    await this.schoolRepo.update(Number(id), school);
    return this.schoolRepo.findOne({ where: { id: Number(id) } });
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  @Roles('superadmin')
  remove(@Param('id') id: string) {
    return this.schoolRepo.delete(Number(id));
  }

  // Эксклюзивный эндпоинт для superadmin: получить учителей школы
  @Get(':id/teachers')
  @Roles('superadmin')
  async getSchoolTeachers(@Param('id') id: string) {
    // Здесь предполагается, что у User есть поле schoolId
    const userRepo = this.schoolRepo.manager.getRepository('User');
    return userRepo.find({ where: { role: 'teacher', school: { id: Number(id) } } });
  }

  @Get('code/:code')
  @Roles('admin', 'superadmin', 'teacher')
  async getByCode(@Param('code') code: string) {
    return this.schoolRepo.findOne({ where: { code } });
  }

  // Получить классы школы по коду
  @Get('code/:code/classes')
  @Roles('admin', 'superadmin', 'teacher')
  async getClassesBySchoolCode(@Param('code') code: string) {
    const school = await this.schoolRepo.findOne({ where: { code } });
    if (!school) return [];
    const classRepo = this.schoolRepo.manager.getRepository('ClassEntity');
    return classRepo.find({ where: { school: { id: school.id } } });
  }

  // Получить учителей школы по коду
  @Get('code/:code/teachers')
  @Roles('admin', 'superadmin', 'teacher')
  async getTeachersBySchoolCode(@Param('code') code: string) {
    const school = await this.schoolRepo.findOne({ where: { code } });
    if (!school) return [];
    const userRepo = this.schoolRepo.manager.getRepository('User');
    return userRepo.find({ where: { role: 'teacher', school: { id: school.id } } });
  }
} 