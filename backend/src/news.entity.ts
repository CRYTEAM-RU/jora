import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { School } from './school.entity';
import { ClassEntity } from './class.entity';

@Entity()
export class News {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column('text')
  text!: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;

  @ManyToOne(() => User, { nullable: false })
  author!: User;

  @ManyToOne(() => School, { nullable: true })
  school?: School;

  @ManyToOne(() => ClassEntity, { nullable: true })
  classEntity?: ClassEntity;
} 