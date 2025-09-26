// src/models/Page/PageFaker.ts
import { Random } from '../../lib/utils/Ramdom';
import { FacebookPage, PageTask } from './types';

export class PageFacebookFaker {
  private static pageNames = [
    'Tech Innovators', 'Digital Marketing Pros', 'Web Development Masters',
    'AI Revolution', 'Cloud Computing Experts', 'Mobile App Developers',
    'Data Science Community', 'Cyber Security Hub', 'Blockchain Enthusiasts',
    'Startup Founders Network', 'Digital Creators', 'E-commerce Solutions',
    'Social Media Experts', 'Content Strategy Pros', 'UI/UX Designers'
  ];

  private static categories = [
    { id: '2200', name: 'Software Company' },
    { id: '2256', name: 'Internet Company' },
    { id: '361282040719868', name: 'Blogger' },
    { id: '1303', name: 'Consulting Agency' },
    { id: '2236', name: 'Marketing Agency' },
    { id: '2740', name: 'Education Website' },
    { id: '2303', name: 'Community Organization' },
    { id: '1988', name: 'Product/Service' },
    { id: '2603', name: 'Media/News Company' },
    { id: '2703', name: 'Technology Company' }
  ];

  private static tasks: PageTask[] = [
    'ANALYZE', 'ADVERTISE', 'MODERATE', 'CREATE_CONTENT', 'MANAGE'
  ];

  /**
   * Genera una página fake similar a la respuesta real de Facebook
   */
  static generateFakePage(userId?: string): FacebookPage {
    const category = Random.arrayElement(this.categories);
    const tasks = this.generateRandomTasks();
    
    return {
      id: `page_${Random.uuid()}`,
      name: Random.arrayElement(this.pageNames),
      access_token: this.generatePageAccessToken(),
      category: category.name,
      category_list: [category],
      tasks: tasks,
      created_time: Random.date(new Date(2015, 0, 1), new Date()),
      link: `https://www.facebook.com/${Random.number(100000, 999999)}`,
      picture: this.generatePagePicture(),
      about: this.generatePageDescription(),
      description: `Página oficial de ${Random.arrayElement(this.pageNames)}`,
      fan_count: Random.number(100, 100000),
      is_verified: Random.boolean(),
      verification_status: Random.boolean() ? 'blue_verified' : 'not_verified',
    };
  }

  /**
   * Genera múltiples páginas fake
   */
  static generateFakePages(count: number, userId?: string): FacebookPage[] {
    return Array.from({ length: count }, () => this.generateFakePage(userId));
  }

  /**
   * Simula la respuesta completa de la API de Facebook
   */
  static generatePagesResponse(count: number = 5): any {
    const pages = this.generateFakePages(count);
    
    return {
      data: pages,
      paging: {
        cursors: {
          before: `cursor_before_${Random.uuid()}`,
          after: `cursor_after_${Random.uuid()}`
        },
        next: `https://graph.facebook.com/v15.0/me/accounts?after=${Random.uuid()}`,
        previous: `https://graph.facebook.com/v15.0/me/accounts?before=${Random.uuid()}`
      }
    };
  }

  private static generatePageAccessToken(): string {
    const prefix = 'EAA';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const tokenLength = 200;
    
    let token = prefix;
    for (let i = 0; i < tokenLength - prefix.length; i++) {
      token += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    
    return token;
  }

  private static generateRandomTasks(): PageTask[] {
    const taskCount = Random.number(2, this.tasks.length);
    const shuffledTasks = [...this.tasks].sort(() => 0.5 - Math.random());
    return shuffledTasks.slice(0, taskCount);
  }

  private static generatePagePicture(): any {
    return {
      data: {
        height: 200,
        width: 200,
        is_silhouette: false,
        url: `https://picsum.photos/200/200?random=${Random.number(1, 1000)}`
      }
    };
  }

  private static generatePageDescription(): string {
    const descriptions = [
      'Compartiendo las últimas tendencias en tecnología y desarrollo.',
      'Tu fuente confiable para estrategias de marketing digital.',
      'Comunidad de desarrolladores apasionados por la innovación.',
      'Explorando el futuro de la inteligencia artificial juntos.',
      'Conectando emprendedores y startups con oportunidades.'
    ];
    return Random.arrayElement(descriptions);
  }
}