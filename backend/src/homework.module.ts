import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Homework } from './homework.entity';
import { HomeworkController } from './homework.controller';
import { AuthModule } from './auth.module';
 
@Module({
  imports: [TypeOrmModule.forFeature([Homework]), AuthModule],
  controllers: [HomeworkController],
})
export class HomeworkModule {} 