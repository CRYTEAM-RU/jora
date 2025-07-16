import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { ClassEntity } from './class.entity';

export type UserRole = 'student' | 'parent' | 'teacher' | 'admin' | 'superadmin';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  username!: string;

  @Column()
  password!: string;

  @Column({ type: 'varchar' })
  role!: UserRole;

  @Column({ nullable: true })
  fullName?: string;

  @Column({ nullable: true })
  email?: string;

  @ManyToOne(() => ClassEntity, (classEntity) => classEntity.students, { nullable: true })
  classEntity?: ClassEntity;

  @Column({ nullable: true })
  parentId?: number; // Для связи с родителем

  @OneToMany(() => User, (user) => user.parent)
  children?: User[];

  @ManyToOne(() => User, (user) => user.children, { nullable: true })
  parent?: User;

  @Column({ type: 'date', nullable: true })
  birthDate?: string;

  @Column({ type: 'json', nullable: true })
  settings?: {
    theme?: 'light' | 'dark';
    [key: string]: any;
  };
} 