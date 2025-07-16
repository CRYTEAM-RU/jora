"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegistrationModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const registration_code_entity_1 = require("./registration-code.entity");
const user_entity_1 = require("./user.entity");
const class_entity_1 = require("./class.entity");
const registration_service_1 = require("./registration.service");
const registration_controller_1 = require("./registration.controller");
let RegistrationModule = class RegistrationModule {
};
exports.RegistrationModule = RegistrationModule;
exports.RegistrationModule = RegistrationModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([registration_code_entity_1.RegistrationCode, user_entity_1.User, class_entity_1.ClassEntity])],
        providers: [registration_service_1.RegistrationService],
        controllers: [registration_controller_1.RegistrationController],
    })
], RegistrationModule);
//# sourceMappingURL=registration.module.js.map