import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity';
import { INestApplication } from '@nestjs/common';

const testUsers = [
  { username: 'student', password: 'student123', role: 'student', fullName: 'Тест Ученик' },
  { username: 'parent', password: 'parent123', role: 'parent', fullName: 'Тест Родитель' },
  { username: 'teacher', password: 'teacher123', role: 'teacher', fullName: 'Тест Учитель' },
  { username: 'admin', password: 'admin123', role: 'admin', fullName: 'Тест Админ' },
  { username: 'guest', password: 'guest123', role: 'student', fullName: 'Тест Гость' },
  { username: 'methodist', password: 'methodist123', role: 'teacher', fullName: 'Тест Методист' },
  { username: 'headteacher', password: 'head123', role: 'teacher', fullName: 'Тест Завуч' },
  { username: 'superadmin', password: 'super123', role: 'admin', fullName: 'Тест Суперадмин' },
];

async function seed() {
  const app: INestApplication = await NestFactory.create(AppModule);
  const userRepo = app.get(getRepositoryToken(User));

  for (const user of testUsers) {
    const exists = await userRepo.findOne({ where: { username: user.username } });
    if (!exists) {
      await userRepo.save(user);
      console.log(`Пользователь ${user.username} создан`);
    } else {
      console.log(`Пользователь ${user.username} уже существует`);
    }
  }
  await app.close();
}

seed().then(() => {
  console.log('Сид завершён');
  process.exit(0);
}).catch(e => {
  console.error(e);
  process.exit(1);
}); 