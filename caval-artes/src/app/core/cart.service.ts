import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { CartItem } from '../shared/models/cart.model';
import { Product } from '../shared/models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items$ = new BehaviorSubject<readonly CartItem[]>([]);
  readonly items$ = this._items$.asObservable();

  readonly count$ = this.items$.pipe(
    map(items => items.reduce((acc, i) => acc + i.quantity, 0))
  );

  readonly total$ = this.items$.pipe(
    map(items => items.reduce((acc, i) => acc + i.product.price * i.quantity, 0))
  );

  add(product: Product, qty = 1): void {
    const current = [...this._items$.value];
    const idx = current.findIndex(i => i.product.id === product.id);
    if (idx > -1) {
      const item = current[idx];
      current[idx] = { ...item, quantity: item.quantity + qty };
    } else {
      current.push({ product, quantity: qty });
    }
    this._items$.next(current);
  }

  decrement(productId: string, qty = 1): void {
    const current = [...this._items$.value];
    const idx = current.findIndex(i => i.product.id === productId);
    if (idx > -1) {
      const item = current[idx];
      const nextQty = item.quantity - qty;
      if (nextQty > 0) {
        current[idx] = { ...item, quantity: nextQty };
      } else {
        current.splice(idx, 1);
      }
      this._items$.next(current);
    }
  }

  remove(productId: string): void {
    this._items$.next(this._items$.value.filter(i => i.product.id !== productId));
  }

  clear(): void {
    this._items$.next([]);
  }
}

