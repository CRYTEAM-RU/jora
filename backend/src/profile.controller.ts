import { Controller, Get, Put, Body, Req, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { JwtAuthGuard } from './auth.guard';

@Controller('me')
@UseGuards(JwtAuthGuard)
export class ProfileController {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  @Get()
  async getProfile(@Req() req) {
    const user = await this.userRepo.findOne({ where: { id: req.user.sub } });
    if (!user) return null;
    // Не возвращаем пароль
    const { password, ...rest } = user;
    return rest;
  }

  @Put()
  async updateProfile(@Req() req, @Body() dto: Partial<User>) {
    await this.userRepo.update(req.user.sub, dto);
    const user = await this.userRepo.findOne({ where: { id: req.user.sub } });
    if (!user) return null;
    const { password, ...rest } = user;
    return rest;
  }

  @Put('theme')
  async updateTheme(@Req() req, @Body() dto: { theme: 'light' | 'dark' }) {
    const user = await this.userRepo.findOne({ where: { id: req.user.sub } });
    if (!user) return null;
    user.settings = { ...user.settings, theme: dto.theme };
    await this.userRepo.save(user);
    const { password, ...rest } = user;
    return rest;
  }
} 