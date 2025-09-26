// src/models/User/TokenService.ts

/**
 * Servicio para generar tokens de acceso similares a los de Facebook
 */
export class TokenService {
  /**
   * Genera un token de acceso fake que simula el formato de Facebook
   */
  static generateAccessToken(): string {
    const prefix = 'EAA';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const tokenLength = 200;
    
    let token = prefix;
    for (let i = 0; i < tokenLength - prefix.length; i++) {
      token += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    
    return token;
  }

  static generateUserAccessToken(): string {
    return this.generateAccessToken();
  }

  static generateLongLivedToken(): string {
    return `EAA_LONG_${this.generateAccessToken().substring(10)}`;
  }

  static isValidTokenFormat(token: string): boolean {
    return token.startsWith('EAA') && token.length > 50;
  }

  static isTokenExpired(token: string, creationTime: Date): boolean {
    const now = new Date();
    const diffInHours = (now.getTime() - creationTime.getTime()) / (1000 * 60 * 60);
    
    if (token.startsWith('EAA_LONG')) {
      return diffInHours > (60 * 24);
    }
    return diffInHours > 2;
  }
}