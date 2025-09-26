"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/models/User.ts
const Random_1 = require("../lib/utils/Random");
const ImageGenerator_1 = require("../lib/generators/ImageGenerator");
/**
 * Representa un usuario autenticado con Facebook Login.
 * Los campos y estructura se basan en la respuesta real de la Graph API (/me endpoint).
 */
class FacebookUser {
    constructor(data) {
        // Metadatos de la respuesta
        this.provider = 'facebook';
        this.id = data.id || Random_1.Random.uuid();
        this.name = data.name || '';
        this.first_name = data.first_name || '';
        this.last_name = data.last_name || '';
        this.email = data.email || '';
        this.picture = data.picture || this.generatePicture();
        this.short_name = data.short_name || '';
        this.name_format = data.name_format || '';
        this.birthday = data.birthday || '';
        this.gender = data.gender || '';
        this.accessToken = data.accessToken; // Token es obligatorio
    }
    /**
     * Genera un objeto de imagen fake que simula la estructura de la Graph API.
     * La API de Facebook retorna un objeto anidado con datos de la imagen.
     */
    generatePicture() {
        const isSilhouette = Random_1.Random.boolean(); // Simula que un usuario puede no tener foto
        return {
            data: {
                height: 200,
                width: 200,
                is_silhouette: isSilhouette,
                url: isSilhouette ? '' : ImageGenerator_1.ImageGenerator.generateAvatar(this.id) // Usa imagen fake si no es silueta
            }
        };
    }
    /**
     * Crea una instancia de FacebookUser a partir del objeto JSON retornado por la Graph API.
     * Este es el método principal que usarás después de que el usuario inicie sesión.
     * @param graphApiResponse - El objeto JSON obtenido de una llamada a /me.
     * @param accessToken - El token de acceso del usuario.
     */
    static fromGraphAPI(graphApiResponse, accessToken) {
        return new FacebookUser(Object.assign(Object.assign({}, graphApiResponse), { accessToken: accessToken }));
    }
    /**
     * Simula una respuesta de la Graph API para desarrollo/testing.
     * Útil para cuando no quieres conectar con la API real de Facebook.
     */
    static generateFakeUser(accessToken) {
        const firstName = Random_1.Random.arrayElement(['Carlos', 'Ana', 'Luis', 'Marta', 'Diego', 'Sofía']);
        const lastName = Random_1.Random.arrayElement(['Gómez', 'López', 'Martínez', 'Rodríguez', 'Pérez']);
        return new FacebookUser({
            id: Random_1.Random.uuid(),
            name: `${firstName} ${lastName}`,
            first_name: firstName,
            last_name: lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
            gender: Random_1.Random.arrayElement(['male', 'female']),
            accessToken: accessToken
        });
    }
    /**
     * Verifica si el token de acceso está cerca de expirar (útil para manejar refrescos).
     * Los tokens de usuario típicamente expiran después de 1-2 horas (cortos) o 60 días (largos).
     */
    isTokenExpiringSoon(thresholdMinutes = 30) {
        // En una implementación real, aquí decodificarías el JWT o verificarías con la API
        // Esto es una simulación para tu API falsa
        return Random_1.Random.boolean(); // Simula aleatoriamente para testing
    }
}
/**
 * Servicio para generar tokens de acceso similares a los de Facebook
 */
class TokenService {
    /**
     * Genera un token de acceso fake que simula el formato de Facebook
     * Los tokens reales de Facebook tienen este formato: EAA...
     */
    static generateAccessToken() {
        const prefix = 'EAA'; // Prefijo típico de tokens de Facebook
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const tokenLength = 200; // Longitud aproximada de tokens reales
        let token = prefix;
        for (let i = 0; i < tokenLength - prefix.length; i++) {
            token += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return token;
    }
    /**
     * Genera un token de acceso de usuario (normalmente expira en 1-2 horas)
     */
    static generateUserAccessToken() {
        return this.generateAccessToken();
    }
    /**
     * Genera un token de acceso de larga duración (60 días)
     */
    static generateLongLivedToken() {
        return `EAA_LONG_${this.generateAccessToken().substring(10)}`;
    }
    /**
     * Verifica si un token tiene formato válido (validación básica)
     */
    static isValidTokenFormat(token) {
        return token.startsWith('EAA') && token.length > 50;
    }
    /**
     * Simula la expiración de un token (para testing)
     */
    static isTokenExpired(token, creationTime) {
        const now = new Date();
        const diffInHours = (now.getTime() - creationTime.getTime()) / (1000 * 60 * 60);
        // Tokens cortos expiran en 1-2 horas, largos en 60 días
        if (token.startsWith('EAA_LONG')) {
            return diffInHours > (60 * 24); // 60 días
        }
        return diffInHours > 2; // 2 horas
    }
}
/**
 * Manager para manejar usuarios Facebook en memoria
 */
class FacebookUserManager {
    constructor() {
        this.users = new Map();
    }
    /**
     * Crea un nuevo usuario fake con token generado automáticamente
     */
    createFakeUser() {
        const accessToken = TokenService.generateUserAccessToken();
        const user = FacebookUser.generateFakeUser(accessToken);
        this.users.set(user.id, user);
        return user;
    }
    /**
     * Crea múltiples usuarios fake
     */
    createFakeUsers(count) {
        const users = [];
        for (let i = 0; i < count; i++) {
            users.push(this.createFakeUser());
        }
        return users;
    }
    /**
     * Obtiene un usuario por ID
     */
    getUserById(id) {
        return this.users.get(id);
    }
    /**
     * Obtiene un usuario por token de acceso
     */
    getUserByToken(accessToken) {
        return Array.from(this.users.values()).find(user => user.accessToken === accessToken);
    }
    /**
     * Valida un token de acceso
     */
    validateToken(accessToken) {
        if (!TokenService.isValidTokenFormat(accessToken)) {
            return false;
        }
        return this.getUserByToken(accessToken) !== undefined;
    }
    /**
     * Obtiene todos los usuarios
     */
    getAllUsers() {
        return Array.from(this.users.values());
    }
    /**
     * Busca usuarios por nombre
     */
    searchUsersByName(name) {
        const searchTerm = name.toLowerCase();
        return Array.from(this.users.values()).filter(user => {
            var _a, _b;
            return user.name.toLowerCase().includes(searchTerm) ||
                ((_a = user.first_name) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(searchTerm)) ||
                ((_b = user.last_name) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(searchTerm));
        });
    }
}
// Exportación CommonJS
module.exports = {
    FacebookUser,
    TokenService,
    FacebookUserManager,
};
//# sourceMappingURL=userFacebook.js.map