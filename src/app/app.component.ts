import { Component, OnInit } from '@angular/core';
import { AuthService } from './shared/auth-service';
import { HeaderComponent } from './header/header.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css', 
  imports: [HeaderComponent, RouterModule],
})
export class AppComponent implements OnInit {

  constructor(private authService: AuthService){}

  ngOnInit(): void {
      this.authService.authenticateFromLocalStorage();
  }
  title = 'pal_app';
}
