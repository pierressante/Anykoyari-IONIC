import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../initialization/product.interface';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.page.html',
  styleUrls: ['./product.page.scss'],
  standalone: false,
})
export class ProductPage {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  product: Product;

  constructor() {
    const productId = Number(this.route.snapshot.paramMap.get('id')) || 1;
    this.product = this.productService.getProduct(productId) ?? this.productService.getProducts()[0];
  }

  formatPrice(price: number): string {
    return `₱${price.toLocaleString('en-PH')}`;
  }
}