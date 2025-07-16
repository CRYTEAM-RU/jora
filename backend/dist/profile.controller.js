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
exports.ProfileController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./user.entity");
const auth_guard_1 = require("./auth.guard");
let ProfileController = class ProfileController {
    userRepo;
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async getProfile(req) {
        const user = await this.userRepo.findOne({ where: { id: req.user.sub } });
        if (!user)
            return null;
        const { password, ...rest } = user;
        return rest;
    }
    async updateProfile(req, dto) {
        await this.userRepo.update(req.user.sub, dto);
        const user = await this.userRepo.findOne({ where: { id: req.user.sub } });
        if (!user)
            return null;
        const { password, ...rest } = user;
        return rest;
    }
    async updateTheme(req, dto) {
        const user = await this.userRepo.findOne({ where: { id: req.user.sub } });
        if (!user)
            return null;
        user.settings = { ...user.settings, theme: dto.theme };
        await this.userRepo.save(user);
        const { password, ...rest } = user;
        return rest;
    }
};
exports.ProfileController = ProfileController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Put)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "updateProfile", null);
__decorate([
    (0, common_1.Put)('theme'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "updateTheme", null);
exports.ProfileController = ProfileController = __decorate([
    (0, common_1.Controller)('me'),
    (0, common_1.UseGuards)(auth_guard_1.JwtAuthGuard),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProfileController);
//# sourceMappingURL=profile.controller.js.map