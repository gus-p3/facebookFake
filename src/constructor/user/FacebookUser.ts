// src/models/User/FacebookUser.ts
import { Random } from '../../lib/utils/Random';
import { ImageGenerator } from '../../lib/generators/ImageGenerator';
import { FacebookPicture, CreateUserData } from './../../models/user/types';

/**
 * Representa un usuario autenticado con Facebook Login.
 */
export class FacebookUser {
    public id: string;
    public name: string;
    public first_name: string;
    public last_name: string;
    public email: string;
    public picture?: FacebookPicture;
    public short_name: string;
    public name_format: string;
    public birthday: string;
    public gender: string;
    public readonly provider: string = 'facebook';
    public accessToken: string;

    constructor(data: CreateUserData) {
        this.id = data.id || Random.uuid();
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

    private generatePicture(): FacebookPicture {
        const isSilhouette = Random.boolean();
        return {
            data: {
                height: 200,
                width: 200,
                is_silhouette: isSilhouette,
                url: isSilhouette ? '' : ImageGenerator.generateAvatar(this.id)
            }
        };
    }

    static fromGraphAPI(graphApiResponse: any, accessToken: string): FacebookUser {
        return new FacebookUser({
            ...graphApiResponse,
            accessToken: accessToken
        });
    }

    static generateFakeUser(accessToken: string, idUser?: string): FacebookUser {
        const names = ['Carlos', 'Ana', 'Luis', 'Marta', 'Diego', 'Sofía'];
        const lastNames = ['Gómez', 'López', 'Martínez', 'Rodríguez', 'Pérez'];
        const genders = ['male', 'female'];

        const firstName = Random.arrayElement(names);
        const lastName = Random.arrayElement(lastNames);
        const gender = Random.arrayElement(genders);

        let userId: string;
        if (!idUser || idUser.trim() === '' || idUser === 'null' || idUser === 'undefined') {
            userId = Random.uuid();
        } else {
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



    toPublicJSON(): object {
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

    isTokenExpiringSoon(thresholdMinutes: number = 30): boolean {
        return Random.boolean();
    }


}
