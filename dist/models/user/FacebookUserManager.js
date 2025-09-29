"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FacebookUserManager = void 0;
// src/models/User/FacebookUserManager.ts
const FacebookUser_1 = require("./FacebookUser");
const TokenService_1 = require("./TokenService");
/**
 * Manager para manejar usuarios Facebook en memoria
 */
class FacebookUserManager {
    constructor() {
        this.users = new Map();
    }
    createFakeUser() {
        const accessToken = TokenService_1.TokenService.generateUserAccessToken();
        const user = FacebookUser_1.FacebookUser.generateFakeUser(accessToken);
        this.users.set(user.id, user);
        return user;
    }
    createFakeUsers(count) {
        const users = [];
        for (let i = 0; i < count; i++) {
            users.push(this.createFakeUser());
        }
        return users;
    }
    getUserById(id) {
        // Si no existe el usuario, creamos uno con ese id
        if (!this.users.has(id)) {
            const accessToken = TokenService_1.TokenService.generateUserAccessToken();
            const user = FacebookUser_1.FacebookUser.generateFakeUser(accessToken, id);
            this.users.set(user.id, user);
        }
        return this.users.get(id);
    }
    getUserByToken(accessToken) {
        return Array.from(this.users.values()).find(user => user.accessToken === accessToken);
    }
    validateToken(accessToken) {
        if (!TokenService_1.TokenService.isValidTokenFormat(accessToken)) {
            return false;
        }
        return this.getUserByToken(accessToken) !== undefined;
    }
    getAllUsers() {
        return Array.from(this.users.values());
    }
    searchUsersByName(name) {
        const searchTerm = name.toLowerCase();
        return Array.from(this.users.values()).filter(user => user.name.toLowerCase().includes(searchTerm) ||
            user.first_name.toLowerCase().includes(searchTerm) ||
            user.last_name.toLowerCase().includes(searchTerm));
    }
    getTotalUsers() {
        return this.users.size;
    }
    deleteUser(id) {
        return this.users.delete(id);
    }
}
exports.FacebookUserManager = FacebookUserManager;
//# sourceMappingURL=FacebookUserManager.js.map