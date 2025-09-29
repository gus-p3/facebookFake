import { FacebookPost, PostType } from './types';
export declare class PostFaker {
    private static commercialMessages;
    private static productLinks;
    private static productImages;
    /**
     * Genera una publicación comercial fake
     */
    static generateFakePost(pageId: string, type?: PostType): FacebookPost;
    /**
     * Genera múltiples publicaciones comerciales
     */
    static generateFakePosts(pageId: string, count: number): FacebookPost[];
    /**
     * Simula la respuesta de crear una publicación comercial
     */
    static generateCreatePostResponse(): any;
}
//# sourceMappingURL=PostFaker.d.ts.map