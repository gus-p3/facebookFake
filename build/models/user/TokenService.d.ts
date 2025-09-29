/**
 * Servicio para generar tokens de acceso similares a los de Facebook
 */
export declare class TokenService {
    /**
     * Genera un token de acceso fake que simula el formato de Facebook
     */
    static generateAccessToken(): string;
    static generateUserAccessToken(): string;
    static generateLongLivedToken(): string;
    static isValidTokenFormat(token: string): boolean;
    static isTokenExpired(token: string, creationTime: Date): boolean;
}
//# sourceMappingURL=TokenService.d.ts.map