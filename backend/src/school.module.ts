import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { School } from './school.entity';
import { SchoolController } from './school.controller';
import { AuthModule } from './auth.module';
 
@Module({
  imports: [TypeOrmModule.forFeature([School]), AuthModule],
  controllers: [SchoolController],
})
export class SchoolModule {} 