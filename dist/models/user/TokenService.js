"use strict";
// src/models/User/TokenService.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenService = void 0;
/**
 * Servicio para generar tokens de acceso similares a los de Facebook
 */
class TokenService {
    /**
     * Genera un token de acceso fake que simula el formato de Facebook
     */
    static generateAccessToken() {
        const prefix = 'EAA';
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const tokenLength = 200;
        let token = prefix;
        for (let i = 0; i < tokenLength - prefix.length; i++) {
            token += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return token;
    }
    static generateUserAccessToken() {
        return this.generateAccessToken();
    }
    static generateLongLivedToken() {
        return `EAA_LONG_${this.generateAccessToken().substring(10)}`;
    }
    static isValidTokenFormat(token) {
        return token.startsWith('EAA') && token.length > 50;
    }
    static isTokenExpired(token, creationTime) {
        const now = new Date();
        const diffInHours = (now.getTime() - creationTime.getTime()) / (1000 * 60 * 60);
        if (token.startsWith('EAA_LONG')) {
            return diffInHours > (60 * 24);
        }
        return diffInHours > 2;
    }
}
exports.TokenService = TokenService;
//# sourceMappingURL=TokenService.js.map