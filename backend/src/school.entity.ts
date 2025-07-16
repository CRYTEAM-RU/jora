import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ClassEntity } from './class.entity';

@Entity()
export class School {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @Column({ nullable: true })
  address?: string;

  @Column({ unique: true, length: 6 })
  code!: string; // 6-значный код портала

  @OneToMany(() => ClassEntity, (classEntity) => classEntity.school)
  classes!: ClassEntity[];
} 