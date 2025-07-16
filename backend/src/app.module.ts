import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './user.entity';
import { UserModule } from './user.module';
import { School } from './school.entity';
import { ClassEntity } from './class.entity';
import { RegistrationCode } from './registration-code.entity';
import { RegistrationModule } from './registration.module';
import { AuthModule } from './auth.module';
import { SchoolModule } from './school.module';
import { ClassModule } from './class.module';
import { ProfileModule } from './profile.module';
import { AuthGosuslugiModule } from './auth-gosuslugi.module';
import { HomeworkModule } from './homework.module';
import { GradeModule } from './grade.module';
import { ScheduleModule } from './schedule.module';
import { MessageModule } from './message.module';
import { NewsModule } from './news.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const dbType = config.get<'sqlite'|'postgres'|'mongodb'>('DB_TYPE', 'sqlite');
        if (dbType === 'sqlite') {
          return {
            type: 'sqlite',
            database: config.get('SQLITE_DB', 'db.sqlite'),
            autoLoadEntities: true,
            synchronize: true,
          };
        } else if (dbType === 'postgres') {
          return {
            type: 'postgres',
            host: config.get('POSTGRES_HOST', 'localhost'),
            port: parseInt(config.get('POSTGRES_PORT', '5432')),
            username: config.get('POSTGRES_USER', 'postgres'),
            password: config.get('POSTGRES_PASSWORD', 'postgres'),
            database: config.get('POSTGRES_DB', 'postgres'),
            autoLoadEntities: true,
            synchronize: true,
          };
        }
        // Для MongoDB используйте @nestjs/mongoose и MongooseModule вместо TypeOrmModule
        // Пример:
        // return {
        //   type: 'mongodb',
        //   url: config.get('MONGO_URL', 'mongodb://localhost:27017/yourdb'),
        //   useNewUrlParser: true,
        //   useUnifiedTopology: true,
        //   autoLoadEntities: true,
        //   synchronize: true,
        // };
        throw new Error('Unsupported DB_TYPE for TypeORM');
      },
    }),
    TypeOrmModule.forFeature([User, School, ClassEntity, RegistrationCode]),
    UserModule,
    RegistrationModule,
    AuthModule,
    SchoolModule,
    ClassModule,
    ProfileModule,
    AuthGosuslugiModule,
    HomeworkModule,
    GradeModule,
    ScheduleModule,
    MessageModule,
    NewsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
