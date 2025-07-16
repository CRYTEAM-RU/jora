"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegistrationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const registration_code_entity_1 = require("./registration-code.entity");
const user_entity_1 = require("./user.entity");
const class_entity_1 = require("./class.entity");
let RegistrationService = class RegistrationService {
    regCodeRepo;
    userRepo;
    classRepo;
    constructor(regCodeRepo, userRepo, classRepo) {
        this.regCodeRepo = regCodeRepo;
        this.userRepo = userRepo;
        this.classRepo = classRepo;
    }
    async registerParent(dto) {
        const regCode = await this.regCodeRepo.findOne({ where: { code: dto.code, role: 'parent', used: false }, relations: ['school'] });
        if (!regCode)
            throw new common_1.BadRequestException('Invalid or used registration code');
        const parent = this.userRepo.create({
            username: dto.email,
            password: dto.password,
            role: 'parent',
            fullName: dto.fullName,
            email: dto.email,
        });
        const savedParent = await this.userRepo.save(parent);
        if (dto.children && dto.children.length) {
            for (const child of dto.children) {
                const classEntity = await this.classRepo.findOne({ where: { id: child.classId } });
                if (!classEntity)
                    throw new common_1.BadRequestException('Invalid class');
                const student = this.userRepo.create({
                    username: `${child.fullName.replace(/\s/g, '').toLowerCase()}_${Date.now()}`,
                    password: Math.random().toString(36).slice(-8),
                    role: 'student',
                    fullName: child.fullName,
                    birthDate: child.birthDate,
                    classEntity,
                    parent,
                });
                await this.userRepo.save(student);
            }
        }
        regCode.used = true;
        await this.regCodeRepo.save(regCode);
        return savedParent;
    }
    async registerStudent(dto) {
        const regCode = await this.regCodeRepo.findOne({ where: { code: dto.code, role: 'student', used: false }, relations: ['school', 'classEntity'] });
        if (!regCode)
            throw new common_1.BadRequestException('Invalid or used registration code');
        const parent = await this.userRepo.findOne({ where: { id: dto.parentId, role: 'parent' } });
        if (!parent)
            throw new common_1.BadRequestException('Parent not found');
        const classEntity = await this.classRepo.findOne({ where: { id: dto.classId } });
        if (!classEntity)
            throw new common_1.BadRequestException('Invalid class');
        const student = this.userRepo.create({
            username: `${dto.fullName.replace(/\s/g, '').toLowerCase()}_${Date.now()}`,
            password: dto.password,
            role: 'student',
            fullName: dto.fullName,
            birthDate: dto.birthDate,
            classEntity,
            parent,
        });
        const savedStudent = await this.userRepo.save(student);
        regCode.used = true;
        await this.regCodeRepo.save(regCode);
        return savedStudent;
    }
};
exports.RegistrationService = RegistrationService;
exports.RegistrationService = RegistrationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(registration_code_entity_1.RegistrationCode)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(class_entity_1.ClassEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], RegistrationService);
//# sourceMappingURL=registration.service.js.map