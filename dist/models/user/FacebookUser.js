"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FacebookUser = void 0;
// src/models/User/FacebookUser.ts
const Random_1 = require("../../lib/utils/Random");
const ImageGenerator_1 = require("../../lib/generators/ImageGenerator");
/**
 * Representa un usuario autenticado con Facebook Login.
 */
class FacebookUser {
    constructor(data) {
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
        this.accessToken = data.accessToken;
    }
    generatePicture() {
        const isSilhouette = Random_1.Random.boolean();
        return {
            data: {
                height: 200,
                width: 200,
                is_silhouette: isSilhouette,
                url: isSilhouette ? '' : ImageGenerator_1.ImageGenerator.generateAvatar(this.id)
            }
        };
    }
    static fromGraphAPI(graphApiResponse, accessToken) {
        return new FacebookUser(Object.assign(Object.assign({}, graphApiResponse), { accessToken: accessToken }));
    }
    static generateFakeUser(accessToken, idUser) {
        const names = ['Carlos', 'Ana', 'Luis', 'Marta', 'Diego', 'Sofía'];
        const lastNames = ['Gómez', 'López', 'Martínez', 'Rodríguez', 'Pérez'];
        const genders = ['male', 'female'];
        const firstName = Random_1.Random.arrayElement(names);
        const lastName = Random_1.Random.arrayElement(lastNames);
        const gender = Random_1.Random.arrayElement(genders);
        let userId;
        if (!idUser || idUser.trim() === '' || idUser === 'null' || idUser === 'undefined') {
            userId = Random_1.Random.uuid();
        }
        else {
            userId = idUser;
        }
        return new FacebookUser({
            id: userId,
            name: `${firstName} ${lastName}`,
            first_name: firstName,
            last_name: lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
            gender: gender,
            accessToken: accessToken
        });
    }
    toPublicJSON() {
        return {
            id: this.id,
            name: this.name,
            first_name: this.first_name,
            last_name: this.last_name,
            email: this.email,
            picture: this.picture,
            short_name: this.short_name,
            name_format: this.name_format,
            birthday: this.birthday,
            gender: this.gender,
            provider: this.provider
        };
    }
    isTokenExpiringSoon(thresholdMinutes = 30) {
        return Random_1.Random.boolean();
    }
}
exports.FacebookUser = FacebookUser;
//# sourceMappingURL=FacebookUser.js.map