export class ImageGenerator {
  static generateAvatar(userId: string): string {
    return `https://i.pravatar.cc/150?u=${userId}`;
  }

  static generateCoverPhoto(): string {
    const covers = [
      'https://picsum.photos/800/300?random=1',
      'https://picsum.photos/800/300?random=2',
      'https://picsum.photos/800/300?random=3',
      'https://picsum.photos/800/300?random=4',
      'https://picsum.photos/800/300?random=5'
    ];
    return covers[Math.floor(Math.random() * covers.length)] || '';
  }

  static generatePostImage(): string | undefined {
    if (Math.random() > 0.6) { // 40% de probabilidad de tener imagen
      return `https://picsum.photos/600/400?random=${Math.floor(Math.random() * 100)}`;
    }
    return undefined;
  }
}