import { Component, inject } from '@angular/core';
import { Product } from '../initialization/product.interface';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.page.html',
  styleUrls: ['./catalog.page.scss'],
  standalone: false,
})
export class CatalogPage {
  private readonly productService = inject(ProductService);
  products: Product[] = this.productService.getProducts();

  formatPrice(price: number): string {
    return `₱${price.toLocaleString('en-PH')}`;
  }

}