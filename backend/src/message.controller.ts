import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards, Req } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';
import { JwtAuthGuard } from './auth.guard';

@Controller('messages')
@UseGuards(JwtAuthGuard)
export class MessageController {
  constructor(
    @InjectRepository(Message)
    private readonly messageRepo: Repository<Message>,
  ) {}

  @Get()
  findAll(@Req() req) {
    // Показываем только сообщения пользователя (входящие и исходящие)
    return this.messageRepo.find({
      where: [
        { recipient: { id: req.user.sub } },
        { sender: { id: req.user.sub } },
      ],
      relations: ['sender', 'recipient'],
      order: { sentAt: 'DESC' },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.messageRepo.findOne({ where: { id: Number(id) }, relations: ['sender', 'recipient'] });
  }

  @Post()
  create(@Body() dto: Partial<Message>) {
    return this.messageRepo.save(this.messageRepo.create(dto));
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: Partial<Message>) {
    await this.messageRepo.update(Number(id), dto);
    return this.messageRepo.findOne({ where: { id: Number(id) }, relations: ['sender', 'recipient'] });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.messageRepo.delete(Number(id));
  }
} 