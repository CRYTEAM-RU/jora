import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity()
export class Grade {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, { nullable: false })
  student!: User;

  @ManyToOne(() => User, { nullable: false })
  teacher!: User;

  @Column()
  subject!: string;

  @Column()
  value!: string; // Например, 5, 4, "зачёт", "н/я"

  @Column({ type: 'date' })
  date!: string;

  @Column({ nullable: true })
  comment?: string;
} 