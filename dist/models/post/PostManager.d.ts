import { FacebookPost, CreatePostData, PostsResponse, PostResponse } from './types';
export declare class PostManager {
    private pagePosts;
    /**
     * Obtener el feed de una página (simula GET /page_id/feed)
     */
    getPageFeed(pageId: string, limit?: number): PostsResponse;
    /**
     * Crear una nueva publicación (simula POST /page_id/feed)
     */
    createPost(pageId: string, postData: CreatePostData): PostResponse;
    /**
     * Obtener una publicación específica por ID
     */
    getPostById(postId: string): FacebookPost | undefined;
    /**
     * Buscar publicaciones por texto
     */
    searchPosts(pageId: string, query: string): FacebookPost[];
}
//# sourceMappingURL=PostManager.d.ts.map