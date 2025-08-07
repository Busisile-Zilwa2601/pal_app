import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { AuthService } from '../shared/auth-service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [ReactiveFormsModule, CommonModule, RouterModule]
})
export class HeaderComponent implements OnInit, OnDestroy {
    
    private authenticationSub: Subscription;
    userAuthenticated = false;
    
    constructor(private authService: AuthService) {
     }

    ngOnDestroy(): void {
        this.authenticationSub.unsubscribe();
    }


    ngOnInit(): void {
        this.userAuthenticated = this.authService.getIsAuthenticated();
        this.authenticationSub = this.authService.getAuthenticatedSub().subscribe(status => {
            this.userAuthenticated = status;
        })
        
    }

    logout(event?: MouseEvent){
        event?.stopPropagation();
        event?.preventDefault();
        const email = localStorage.getItem('email');
        this.authService.logout(email);
    }

}