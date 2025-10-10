// src/models/User/FacebookUserManager.ts
import { FacebookUser } from './../../constructor/user/FacebookUser';
import { TokenService } from './../../lib/generators/TokenService';

/**
 * Manager para manejar usuarios Facebook en memoria
 */
export class FacebookUserManager {
  private users: Map<string, FacebookUser> = new Map();

  createFakeUser(): FacebookUser {
    const accessToken = TokenService.generateUserAccessToken();
    const user = FacebookUser.generateFakeUser(accessToken);
    this.users.set(user.id, user);
    return user;
  }

  createFakeUsers(count: number): FacebookUser[] {
    const users: FacebookUser[] = [];
    for (let i = 0; i < count; i++) {
      users.push(this.createFakeUser());
    }
    return users;
  }

  getUserById(id: string): FacebookUser | undefined {
    // Si no existe el usuario, creamos uno con ese id
    if (!this.users.has(id)) {
      const accessToken = TokenService.generateUserAccessToken();
      const user = FacebookUser.generateFakeUser(accessToken, id);
      this.users.set(user.id, user);
    }

    return this.users.get(id);
  }

  getUserByToken(accessToken: string): FacebookUser | undefined {
    return Array.from(this.users.values()).find(user => user.accessToken === accessToken);
  }

  validateToken(accessToken: string): boolean {
    if (!TokenService.isValidTokenFormat(accessToken)) {
      return false;
    }
    return this.getUserByToken(accessToken) !== undefined;
  }

  getAllUsers(): FacebookUser[] {
    return Array.from(this.users.values());
  }

  searchUsersByName(name: string): FacebookUser[] {
    const searchTerm = name.toLowerCase();
    return Array.from(this.users.values()).filter(user =>
      user.name.toLowerCase().includes(searchTerm) ||
      user.first_name.toLowerCase().includes(searchTerm) ||
      user.last_name.toLowerCase().includes(searchTerm)
    );
  }

  getTotalUsers(): number {
    return this.users.size;
  }

  deleteUser(id: string): boolean {
    return this.users.delete(id);
  }
}