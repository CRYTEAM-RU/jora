import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegistrationCode, RegistrationRole } from './registration-code.entity';
import { User, UserRole } from './user.entity';
import { ClassEntity } from './class.entity';

@Injectable()
export class RegistrationService {
  constructor(
    @InjectRepository(RegistrationCode)
    private readonly regCodeRepo: Repository<RegistrationCode>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(ClassEntity)
    private readonly classRepo: Repository<ClassEntity>,
  ) {}

  async registerParent(dto: {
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
    const regCode = await this.regCodeRepo.findOne({ where: { code: dto.code, role: 'parent', used: false }, relations: ['school'] });
    if (!regCode) throw new BadRequestException('Invalid or used registration code');

    const parent = this.userRepo.create({
      username: dto.email,
      password: dto.password, // TODO: hash password
      role: 'parent',
      fullName: dto.fullName,
      email: dto.email,
    });
    const savedParent = await this.userRepo.save(parent);

    if (dto.children && dto.children.length) {
      for (const child of dto.children) {
        const classEntity = await this.classRepo.findOne({ where: { id: child.classId } });
        if (!classEntity) throw new BadRequestException('Invalid class');
        const student = this.userRepo.create({
          username: `${child.fullName.replace(/\s/g, '').toLowerCase()}_${Date.now()}`,
          password: Math.random().toString(36).slice(-8), // временный пароль
          role: 'student',
          fullName: child.fullName,
          birthDate: child.birthDate,
          classEntity,
          parent,
        });
        await this.userRepo.save(student);
      }
    }
    regCode.used = true;
    await this.regCodeRepo.save(regCode);
    return savedParent;
  }

  async registerStudent(dto: {
    code: string;
    fullName: string;
    birthDate: string;
    parentId: number;
    classId: number;
    password: string;
  }): Promise<User> {
    const regCode = await this.regCodeRepo.findOne({ where: { code: dto.code, role: 'student', used: false }, relations: ['school', 'classEntity'] });
    if (!regCode) throw new BadRequestException('Invalid or used registration code');
    const parent = await this.userRepo.findOne({ where: { id: dto.parentId, role: 'parent' } });
    if (!parent) throw new BadRequestException('Parent not found');
    const classEntity = await this.classRepo.findOne({ where: { id: dto.classId } });
    if (!classEntity) throw new BadRequestException('Invalid class');
    const student = this.userRepo.create({
      username: `${dto.fullName.replace(/\s/g, '').toLowerCase()}_${Date.now()}`,
      password: dto.password, // TODO: hash password
      role: 'student',
      fullName: dto.fullName,
      birthDate: dto.birthDate,
      classEntity,
      parent,
    });
    const savedStudent = await this.userRepo.save(student);
    regCode.used = true;
    await this.regCodeRepo.save(regCode);
    return savedStudent;
  }
} 