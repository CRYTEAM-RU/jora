import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Schedule } from './schedule.entity';
import { JwtAuthGuard } from './auth.guard';

@Controller('schedule')
@UseGuards(JwtAuthGuard)
export class ScheduleController {
  constructor(
    @InjectRepository(Schedule)
    private readonly scheduleRepo: Repository<Schedule>,
  ) {}

  @Get()
  findAll() {
    return this.scheduleRepo.find({ relations: ['classEntity', 'teacher'] });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.scheduleRepo.findOne({ where: { id: Number(id) }, relations: ['classEntity', 'teacher'] });
  }

  @Post()
  create(@Body() dto: Partial<Schedule>) {
    return this.scheduleRepo.save(this.scheduleRepo.create(dto));
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: Partial<Schedule>) {
    await this.scheduleRepo.update(Number(id), dto);
    return this.scheduleRepo.findOne({ where: { id: Number(id) }, relations: ['classEntity', 'teacher'] });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.scheduleRepo.delete(Number(id));
  }
} 