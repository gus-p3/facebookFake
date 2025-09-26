"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PostManager_1 = require("./models/post/PostManager");
const PageFacebookManager_1 = require("./models/page/PageFacebookManager");
const FacebookUserManager_1 = require("./models/user/FacebookUserManager");
function main() {
    const userManager = new FacebookUserManager_1.FacebookUserManager();
    const pageManager = new PageFacebookManager_1.PageFacebookManager();
    const postManager = new PostManager_1.PostManager();
    // Crear usuario
    const user = userManager.createFakeUser();
    console.log("Usuario creado:", user);
    // Obtener páginas del usuario
    const pages = pageManager.getUserPages(user.id, 1);
    console.log("Páginas del usuario:", pages);
    // Obtener publicaciones de la página
    const posts = postManager.getPageFeed(pages.data[0].id);
    console.log("Post de la página", posts);
    // Crear nueva publicación
    const newPost = postManager.createPost(pages.data[0].id, {
        message: '🔥 Nueva oferta especial esta semana!',
        published: true
    });
    console.log("Nueva publicación creada:", newPost);
    // Buscar publicaciones
    const searchResults = postManager.searchPosts(pages.data[0].id, "oferta");
    console.log("Publicaciones encontradas:", searchResults);
    // Obtener publicación por ID
    const specificPost = postManager.getPostById(posts.data[0].id);
    console.log("Publicación específica:", specificPost);
}
main();
//# sourceMappingURL=index.js.map