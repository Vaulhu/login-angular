import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule], 
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private authService = inject(AuthService);

  username = '';
  password = '';

  onLogin() {
    if (this.username && this.password === '123') { // la contraseña es 123, el usuario cualquiera mientras no este vacio
      this.authService.login(this.username);
    } else {
      alert('Error: Usuario o contraseña incorrectos');
    }
  }
}