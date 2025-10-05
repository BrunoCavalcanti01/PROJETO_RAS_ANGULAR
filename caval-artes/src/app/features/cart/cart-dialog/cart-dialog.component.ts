import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgFor, NgIf, AsyncPipe, CurrencyPipe } from '@angular/common';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { CartService } from '../../../core/cart.service';
import { CheckoutDialogComponent } from '../../checkout/checkout-dialog/checkout-dialog.component';

@Component({
  selector: 'ca-cart-dialog',
  standalone: true,
  imports: [
    NgFor, NgIf, AsyncPipe, CurrencyPipe,
    MatDialogModule, MatButtonModule, MatIconModule, MatDividerModule
  ],
  templateUrl: './cart-dialog.component.html',
  styleUrl: './cart-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CartDialogComponent {
  private readonly cart = inject(CartService);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef = inject<MatDialogRef<CartDialogComponent>>(MatDialogRef);

  readonly items$ = this.cart.items$;
  readonly total$ = this.cart.total$;

  remove(productId: string): void {
    this.cart.remove(productId);
  }

  openCheckout(): void {
    this.dialogRef.close();
    this.dialog.open(CheckoutDialogComponent, {
      width: '680px',
      maxWidth: '95vw'
    });
  }
}

