import { Controller, Post, Body } from '@nestjs/common';
import { RegistrationService } from './registration.service';
import { User } from './user.entity';

@Controller('register')
export class RegistrationController {
  constructor(private readonly registrationService: RegistrationService) {}

  @Post('parent')
  registerParent(@Body() dto: {
    code: string;
    fullName: string;
    email: string;
    password: string;
    children?: Array<{
      fullName: string;
      birthDate: string;
      classId: number;
    }>;
  }): Promise<User> {
    return this.registrationService.registerParent(dto);
  }

  @Post('student')
  registerStudent(@Body() dto: {
    code: string;
    fullName: string;
    birthDate: string;
    parentId: number;
    classId: number;
    password: string;
  }): Promise<User> {
    return this.registrationService.registerStudent(dto);
  }
} 