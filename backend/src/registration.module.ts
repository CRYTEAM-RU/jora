import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegistrationCode } from './registration-code.entity';
import { User } from './user.entity';
import { ClassEntity } from './class.entity';
import { RegistrationService } from './registration.service';
import { RegistrationController } from './registration.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RegistrationCode, User, ClassEntity])],
  providers: [RegistrationService],
  controllers: [RegistrationController],
})
export class RegistrationModule {} 