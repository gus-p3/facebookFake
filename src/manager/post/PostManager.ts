import { FacebookPost, CreatePostData, PostsResponse, PostResponse } from './../../models/post/types';
import { PostFaker } from './../../constructor/post/PostFaker';
import { Random } from '../../lib/utils/Random';

export class PostManager {
  private pagePosts: Map<string, FacebookPost[]> = new Map(); // pageId -> posts[]

  /**
   * Obtener el feed de una página (simula GET /page_id/feed)
   */
  getPageFeed(pageId: string, limit: number = 10): PostsResponse {
    if (!this.pagePosts.has(pageId)) {
      // Crear publicaciones fake para la página si no existen
      const postCount = Random.number(3, 8);
      this.pagePosts.set(pageId, PostFaker.generateFakePosts(pageId, postCount));
    }

    const posts = this.pagePosts.get(pageId) || [];
    const sortedPosts = posts.sort((a, b) => 
      new Date(b.created_time).getTime() - new Date(a.created_time).getTime()
    );

    return {
      data: sortedPosts.slice(0, limit)
    };
  }

  /**
   * Crear una nueva publicación (simula POST /page_id/feed)
   */
  createPost(pageId: string, postData: CreatePostData): PostResponse {
    if (!this.pagePosts.has(pageId)) {
      this.pagePosts.set(pageId, []);
    }

    const newPost: FacebookPost = {
      id: `post_${Random.uuid()}`,
      message: postData.message,
      link: postData.link,
      created_time: new Date().toISOString(),
      is_published: postData.published !== false,
      scheduled_publish_time: postData.scheduled_publish_time,
      type: postData.link ? 'link' : 'status',
      permalink_url: `https://www.facebook.com/post_${Random.uuid()}`,
      targeting: postData.targeting
    };

    this.pagePosts.get(pageId)!.unshift(newPost);
    return { id: newPost.id };
  }

  /**
   * Obtener una publicación específica por ID
   */
  getPostById(postId: string): FacebookPost | undefined {
    for (const posts of this.pagePosts.values()) {
      const post = posts.find(p => p.id === postId);
      if (post) return post;
    }
    return undefined;
  }

  /**
   * Buscar publicaciones por texto
   */
  searchPosts(pageId: string, query: string): FacebookPost[] {
    const posts = this.pagePosts.get(pageId) || [];
    const searchTerm = query.toLowerCase();
    
    return posts.filter(post => 
      post.message?.toLowerCase().includes(searchTerm)
    );
  }

}
