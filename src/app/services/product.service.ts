import { Injectable } from '@angular/core';
import { Product } from '../initialization/product.interface';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products: Product[] = [
    {
      id: 1, name: 'Crochet Tulip Pot', category: 'crochet', price: 450,
      description: 'A delightful potted arrangement of crocheted tulips in soft purple and white shades, nestled in a handmade beige crochet pot. A forever-blooming desk companion.',
      image: 'assets/anykoyari/1778220067802.jpg', accent: '#C2A4DD',
    },
    {
      id: 2, name: 'Purple Flower Bouquet Keychain', category: 'crochet', price: 150,
      description: 'A dainty crocheted bouquet keychain made with clusters of purple flowers and green leaves, tied with a white ribbon. Attach it to your bag for a cute floral touch!',
      image: 'assets/anykoyari/1778220074754.jpg', accent: '#C2A4DD',
    },
    {
      id: 3, name: 'Rose & Lavender Wrapped Bouquet', category: 'crochet', price: 750,
      description: 'A stunning wrapped crochet bouquet featuring pink roses and purple lavender sprigs, presented in elegant white and gold paper wrapping with a satin ribbon.',
      image: 'assets/anykoyari/1778220078284.jpg', accent: '#fce7f3',
    },
    {
      id: 4, name: 'Purple & Teal Rose Bouquet', category: 'crochet', price: 680,
      description: 'A lush crocheted bouquet bursting with purple and teal rose buds nestled among vibrant green leaves. Makes a beautiful everlasting gift.',
      image: 'assets/anykoyari/1778220082182.jpg', accent: '#ccfbf1',
    },
    {
      id: 5, name: 'Red Rose Crochet Bouquet', category: 'crochet', price: 720,
      description: 'A romantic bouquet of rich red crochet roses wrapped in a handmade cream crochet sleeve and tied with a white satin ribbon. The perfect gift that never wilts.',
      image: 'assets/anykoyari/1778220088846.jpg', accent: '#fee2e2',
    },
    {
      id: 6, name: 'Tulip Bouquet', category: 'crochet', price: 650,
      description: 'A beautiful hand-wrapped bouquet of crocheted tulips in purple, pink, and white, presented in dreamy pink and cream paper. A heartfelt gift for any occasion.',
      image: 'assets/anykoyari/1778220094848.jpg', accent: '#fce7f3',
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProduct(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }
}