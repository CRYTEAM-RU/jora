import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { School } from './school.entity';
import { User } from './user.entity';

@Entity()
export class ClassEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string; // Например, "7А"

  @Column({ nullable: true })
  homeroomTeacher?: string;

  @ManyToOne(() => School, (school) => school.classes)
  school!: School;

  @OneToMany(() => User, (user) => user.classEntity)
  students!: User[];
} 