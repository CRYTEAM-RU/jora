import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { ClassEntity } from './class.entity';
import { User } from './user.entity';

@Entity()
export class Schedule {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'date' })
  date!: string;

  @ManyToOne(() => ClassEntity, { nullable: false })
  classEntity!: ClassEntity;

  @Column()
  subject!: string;

  @ManyToOne(() => User, { nullable: false })
  teacher!: User;

  @Column()
  startTime!: string; // "08:30"

  @Column()
  endTime!: string; // "09:15"

  @Column({ nullable: true })
  room?: string;
} 