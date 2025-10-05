import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, NgFor } from '@angular/common';
import { ProductsService } from '../../core/products.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Observable } from 'rxjs';
import { Product } from '../../shared/models/product.model';
import { CartService } from '../../core/cart.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'ca-products',
  standalone: true,
  imports: [NgFor, AsyncPipe, ProductCardComponent, MatSnackBarModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsComponent {
  private readonly productsService = inject(ProductsService);
  private readonly cart = inject(CartService);
  private readonly snack = inject(MatSnackBar);

  readonly products$: Observable<Product[]> = this.productsService.products$;

  onBuy(product: Product): void {
    this.cart.add(product, 1);
    this.snack.open('Produto adicionado ao carrinho', 'OK', { duration: 1500 });
  }
}
