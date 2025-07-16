import { Controller, Post, Body } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from './user.entity';

@Controller('auth/gosuslugi')
export class AuthGosuslugiController {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  // Мок-эндпоинт для OAuth callback
  @Post('callback')
  async gosuslugiCallback(@Body() dto: {
    snils: string; // уникальный идентификатор
    fullName: string;
    email?: string;
    birthDate?: string;
    schoolName?: string;
  }) {
    let user = await this.userRepo.findOne({ where: { username: dto.snils } });
    if (!user) {
      user = this.userRepo.create({
        username: dto.snils,
        password: Math.random().toString(36).slice(-8),
        role: 'student',
        fullName: dto.fullName,
        email: dto.email,
        birthDate: dto.birthDate,
      });
      await this.userRepo.save(user);
    }
    const payload = { sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: { id: user.id, fullName: user.fullName, role: user.role },
    };
  }
} 