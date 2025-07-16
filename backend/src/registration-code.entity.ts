import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { School } from './school.entity';
import { ClassEntity } from './class.entity';

export type RegistrationRole = 'student' | 'parent';

@Entity()
export class RegistrationCode {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  code!: string;

  @Column({ type: 'varchar' })
  role!: RegistrationRole;

  @ManyToOne(() => School, { nullable: false })
  school!: School;

  @ManyToOne(() => ClassEntity, { nullable: true })
  classEntity?: ClassEntity;

  @Column({ default: false })
  used!: boolean;

  @Column({ nullable: true })
  expiresAt?: Date;
} 