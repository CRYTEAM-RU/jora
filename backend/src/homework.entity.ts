import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { ClassEntity } from './class.entity';
import { User } from './user.entity';

@Entity()
export class Homework {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column('text')
  description!: string;

  @Column({ type: 'date' })
  dueDate!: string;

  @ManyToOne(() => ClassEntity, { nullable: false })
  classEntity!: ClassEntity;

  @ManyToOne(() => User, { nullable: false })
  teacher!: User;
} 