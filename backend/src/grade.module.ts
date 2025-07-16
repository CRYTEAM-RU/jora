import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Grade } from './grade.entity';
import { GradeController } from './grade.controller';
import { AuthModule } from './auth.module';
 
@Module({
  imports: [TypeOrmModule.forFeature([Grade]), AuthModule],
  controllers: [GradeController],
})
export class GradeModule {} 