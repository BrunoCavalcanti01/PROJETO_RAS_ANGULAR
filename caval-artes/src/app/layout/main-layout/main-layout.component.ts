import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { AsyncPipe } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { CartService } from '../../core/cart.service';
import { Observable } from 'rxjs';
import { CartDialogComponent } from '../../features/cart/cart-dialog/cart-dialog.component';

@Component({
  selector: 'ca-main-layout',
  standalone: true,
  imports: [
    RouterOutlet, RouterLink, RouterLinkActive,
    MatToolbarModule, MatIconModule, MatButtonModule, MatBadgeModule, MatDialogModule, AsyncPipe
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutComponent {
  private readonly cart = inject(CartService);
  private readonly dialog = inject(MatDialog);

  readonly cartCount$: Observable<number> = this.cart.count$;

  openCart(): void {
    this.dialog.open(CartDialogComponent, {
      width: '560px',
      maxWidth: '95vw'
    });
  }
}
