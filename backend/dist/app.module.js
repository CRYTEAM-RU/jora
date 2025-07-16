"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const user_entity_1 = require("./user.entity");
const user_module_1 = require("./user.module");
const school_entity_1 = require("./school.entity");
const class_entity_1 = require("./class.entity");
const registration_code_entity_1 = require("./registration-code.entity");
const registration_module_1 = require("./registration.module");
const auth_module_1 = require("./auth.module");
const school_module_1 = require("./school.module");
const class_module_1 = require("./class.module");
const profile_module_1 = require("./profile.module");
const auth_gosuslugi_module_1 = require("./auth-gosuslugi.module");
const homework_module_1 = require("./homework.module");
const grade_module_1 = require("./grade.module");
const schedule_module_1 = require("./schedule.module");
const message_module_1 = require("./message.module");
const news_module_1 = require("./news.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => {
                    const dbType = config.get('DB_TYPE', 'sqlite');
                    if (dbType === 'sqlite') {
                        return {
                            type: 'sqlite',
                            database: config.get('SQLITE_DB', 'db.sqlite'),
                            autoLoadEntities: true,
                            synchronize: true,
                        };
                    }
                    else if (dbType === 'postgres') {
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
                    throw new Error('Unsupported DB_TYPE for TypeORM');
                },
            }),
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.User, school_entity_1.School, class_entity_1.ClassEntity, registration_code_entity_1.RegistrationCode]),
            user_module_1.UserModule,
            registration_module_1.RegistrationModule,
            auth_module_1.AuthModule,
            school_module_1.SchoolModule,
            class_module_1.ClassModule,
            profile_module_1.ProfileModule,
            auth_gosuslugi_module_1.AuthGosuslugiModule,
            homework_module_1.HomeworkModule,
            grade_module_1.GradeModule,
            schedule_module_1.ScheduleModule,
            message_module_1.MessageModule,
            news_module_1.NewsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map