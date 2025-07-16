"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthGosuslugiModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_1 = require("@nestjs/jwt");
const user_entity_1 = require("./user.entity");
const auth_gosuslugi_controller_1 = require("./auth-gosuslugi.controller");
let AuthGosuslugiModule = class AuthGosuslugiModule {
};
exports.AuthGosuslugiModule = AuthGosuslugiModule;
exports.AuthGosuslugiModule = AuthGosuslugiModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.User]),
            jwt_1.JwtModule.register({
                secret: process.env.JWT_SECRET || 'supersecret',
                signOptions: { expiresIn: '7d' },
            }),
        ],
        controllers: [auth_gosuslugi_controller_1.AuthGosuslugiController],
    })
], AuthGosuslugiModule);
//# sourceMappingURL=auth-gosuslugi.module.js.map