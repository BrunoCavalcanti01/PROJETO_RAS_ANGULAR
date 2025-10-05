import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { CartService } from '../../../core/cart.service';
import { take, firstValueFrom } from 'rxjs';

type PaymentMethod = 'PIX' | 'Boleto' | 'Cartão';

@Component({
  selector: 'ca-checkout-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule, NgIf, NgFor, AsyncPipe, CurrencyPipe,
    MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule,
    MatRadioModule, MatDividerModule, MatSnackBarModule
  ],
  templateUrl: './checkout-dialog.component.html',
  styleUrl: './checkout-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CheckoutDialogComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly cart = inject(CartService);
  private readonly snack = inject(MatSnackBar);
  private readonly dialogRef = inject<MatDialogRef<CheckoutDialogComponent>>(MatDialogRef);

  readonly items$ = this.cart.items$;
  readonly total$ = this.cart.total$;

  readonly form = this.fb.group({
    payment: this.fb.control<PaymentMethod>('PIX', { validators: [Validators.required] }),
    name: this.fb.control('', { validators: [Validators.required, Validators.minLength(3)] }),
    cep: this.fb.control('', { validators: [Validators.required, Validators.pattern(/^\d{5}-?\d{3}$/)] }),
    address: this.fb.control('', { validators: [Validators.required, Validators.minLength(3)] }),
    number: this.fb.control('', { validators: [Validators.required] }),
    city: this.fb.control('', { validators: [Validators.required] }),
    state: this.fb.control('', { validators: [Validators.required, Validators.minLength(2), Validators.maxLength(2)] }),
    complement: this.fb.control<string | null>(null)
  });

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const orderItems = await firstValueFrom(this.items$.pipe(take(1)));
    if (!orderItems.length) {
      this.snack.open('Seu carrinho está vazio.', 'OK', { duration: 1500 });
      return;
    }

    const payload = {
      customer: {
        name: this.form.value.name!,
        address: {
          cep: this.form.value.cep!,
          address: this.form.value.address!,
          number: this.form.value.number!,
          city: this.form.value.city!,
          state: this.form.value.state!,
          complement: this.form.value.complement ?? undefined
        }
      },
      payment: this.form.value.payment!,
      items: orderItems.map(it => ({
        id: it.product.id,
        title: it.product.name,
        unit_price: it.product.price,
        quantity: it.quantity,
        total: it.product.price * it.quantity
      })),
      total: await firstValueFrom(this.total$.pipe(take(1)))
    };

    console.log('[Checkout] Pedido criado:', payload);

    this.cart.clear();
    this.snack.open('Pedido realizado com sucesso!', 'OK', { duration: 1800 });
    this.dialogRef.close();
  }
}
