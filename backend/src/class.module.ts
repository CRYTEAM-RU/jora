import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassEntity } from './class.entity';
import { ClassController } from './class.controller';
import { AuthModule } from './auth.module';
 
@Module({
  imports: [TypeOrmModule.forFeature([ClassEntity]), AuthModule],
  controllers: [ClassController],
})
export class ClassModule {} 