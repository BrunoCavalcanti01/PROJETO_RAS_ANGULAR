import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ca-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {}
