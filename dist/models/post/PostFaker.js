"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostFaker = void 0;
const Ramdom_1 = require("../../lib/utils/Ramdom");
class PostFaker {
    /**
     * Genera una publicación comercial fake
     */
    static generateFakePost(pageId, type = 'status') {
        const postId = `post_${Ramdom_1.Random.uuid()}`;
        const isPublished = Ramdom_1.Random.boolean();
        let message = Ramdom_1.Random.arrayElement(this.commercialMessages);
        let link;
        let picture;
        // Determinar tipo de publicación
        switch (type) {
            case 'link':
                link = Ramdom_1.Random.arrayElement(this.productLinks);
                message += `\n\n👉 ${link}`;
                break;
            case 'photo':
                picture = Ramdom_1.Random.arrayElement(this.productImages);
                message += '\n\n📸 ¡Mira nuestras fotos!';
                break;
            case 'video':
                message += '\n\n🎥 Mira nuestro nuevo video demostrativo!';
                break;
        }
        // Agregar hashtags comerciales
        const hashtags = ['#Ofertas', '#Descuentos', '#NuevoStock', '#TiendaOnline', '#Compras'];
        const selectedHashtags = hashtags.sort(() => 0.5 - Math.random()).slice(0, Ramdom_1.Random.number(2, 4));
        message += `\n\n${selectedHashtags.join(' ')}`;
        return {
            id: postId,
            message: message,
            link: link,
            created_time: Ramdom_1.Random.date(new Date(2024, 0, 1), new Date()).toISOString(),
            is_published: isPublished,
            type: type,
            permalink_url: `https://www.facebook.com/${postId}`,
            picture: picture,
            full_picture: picture,
        };
    }
    /**
     * Genera múltiples publicaciones comerciales
     */
    static generateFakePosts(pageId, count) {
        const postTypes = ['status', 'link', 'photo', 'video'];
        return Array.from({ length: count }, () => {
            const type = Ramdom_1.Random.arrayElement(postTypes);
            return this.generateFakePost(pageId, type);
        });
    }
    /**
     * Simula la respuesta de crear una publicación comercial
     */
    static generateCreatePostResponse() {
        return {
            id: `post_${Ramdom_1.Random.uuid()}`
        };
    }
}
exports.PostFaker = PostFaker;
PostFaker.commercialMessages = [
    // Mensajes de DESCUENTOS y OFERTAS
    '🔥 OFERTA ESPECIAL: 50% de descuento en toda la tienda este fin de semana! No te lo pierdas!',
    '🎉 ¡Gran liquidación! Hasta 70% de descuento en productos seleccionados. Solo por tiempo limitado.',
    '💰 PRECIOS INCREÍBLES: Descuentos del 30% en electrónica. ¡Stock limitado!',
    '🛍️ ¡Oferta relámpago! 24 horas con 40% de descuento en moda verano.',
    '📦 CYBER MONDAY: Descuentos exclusivos online. ¡Compra ahora y ahorra!',
    // Mensajes de NUEVOS PRODUCTOS
    '🚀 ¡NUEVO LANZAMIENTO! Ya disponible nuestra última colección de invierno 2024.',
    '🌟 PRODUCTO NUEVO: Acabamos de recibir el último modelo de smartphones. ¡Reserva el tuyo!',
    '📱 ¡EXCLUSIVO! Somos los primeros en tener el nuevo producto. Pregunta por disponibilidad.',
    '👕 NUEVA COLECCIÓN: Ropa deportiva de alta calidad. Perfecta para tu rutina de ejercicio.',
    '💻 ¡Llegó lo que esperabas! Nuevos laptops gaming en stock. Especificaciones increíbles.',
    // Mensajes de TEMPORADAS y FECHAS ESPECIALES
    '🎄 Prepárate para Navidad! Descuentos especiales en regalos y decoración.',
    '🌞 OFERTA DE VERANO: Todo para tus vacaciones con 25% de descuento.',
    '🎓 ¡Temporada escolar! Descuentos en útiles, mochilas y uniformes.',
    '❤️ San Valentín especial: Regalos únicos con entrega express gratuita.',
    '🎁 OFERTA BLACK FRIDAY: Los precios más bajos del año. ¡Prepárate!',
    // Mensajes de STOCK y DISPONIBILIDAD
    '⚠️ ÚLTIMAS UNIDADES: Este producto se está agotando rápido. ¡No te quedes sin él!',
    '📢 ¡RE-STOCK! Volvió el producto más solicitado. Corre antes que se acabe.',
    '🔄 NUEVO STOCK: Ya tenemos disponibles los productos que tanto pedían.',
    '⏰ EDICIÓN LIMITADA: Solo 50 unidades disponibles. Primero en llegar, primero en servir.',
    '🎯 PRODUCTO AGOTÁNDOSE: Quedan pocas unidades. ¡Aprovecha ahora!',
    // Mensajes de VENTAS y PROMOCIONES GENERALES
    '🛒 ¡Gran venta de temporada! 3x2 en todos los productos de hogar.',
    '💳 12 meses sin intereses en compras mayores a $1000. ¡Aprovecha!',
    '🚚 Envío gratis en compras superiores a $500. ¡Solo hoy!',
    '🎊 ¡Aniversario de la tienda! Descuentos especiales toda la semana.',
    '⭐ CLIENTES PREFERENTES: Acceso anticipado a nuestras ofertas.',
    // Mensajes de PRODUCTOS ESPECÍFICOS
    '📺 TVs Smart 4K desde $299. Financiamiento disponible.',
    '👟 Zapatillas deportivas con 40% de descuento. Todos los talles.',
    '💄 Maquillaje de importación con 25% off. ¡Colores nuevos!',
    '🏠 Muebles para hogar: 50% de descuento en sala y comedor.',
    '📚 Libros bestsellers 2x1. Promoción válida hasta agotar stock.',
    // Mensajes URGENTES y LIMITED TIME
    '⏳ ÚLTIMO DÍA: Oferta termina a medianoche. ¡No esperes más!',
    '🚨 OFERTA FLASH: Solo las primeras 20 compras obtienen un regalo extra.',
    '💥 ¡SORPRESA! Descuento adicional del 10% al mencionar este post.',
    '🎯 EXCLUSIVO PARA SEGUIDORES: Código descuento "FACEBOOK10"',
    '🌟 ¡NUEVO HORARIO! Ahora abrimos hasta las 10pm para tu comodidad.'
];
PostFaker.productLinks = [
    'https://tienda.com/ofertas/especiales',
    'https://tienda.com/nuevos-productos',
    'https://tienda.com/descuentos-verano',
    'https://tienda.com/black-friday',
    'https://tienda.com/cyber-monday',
    'https://tienda.com/liquidacion-stock',
    'https://tienda.com/regalos-navidad',
    'https://tienda.com/electrodomesticos-oferta'
];
PostFaker.productImages = [
    'https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=800', // Ofertas
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800', // Ropa
    'https://images.unsplash.com/photo-1468436139062-f60a71c5c892?w=800', // Tecnología
    'https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?w=800', // Hogar
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800', // Deportes
    'https://images.unsplash.com/photo-1587334941582-a8c8d6a8a8a8', // Belleza
];
//# sourceMappingURL=PostFaker.js.map