import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { ProductPageRoutingModule } from './product-routing.module';
import { ProductPage } from './product.page';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, ProductPageRoutingModule, SharedModule],
  declarations: [ProductPage],
})
export class ProductPageModule {}