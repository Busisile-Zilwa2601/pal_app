import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Subject } from "rxjs";
import { AuthModel } from "./auth-model";
import { LoginOutModel } from "./logout-model";

@Injectable({providedIn:"root"})
export class AuthService{
    
    private token: string;
    private authenticatedSub = new Subject<boolean>();
    private isAuthenticated = false;
    private logoutTimer: any;

    getIsAuthenticated(){
        return this.isAuthenticated;
    }
    getAuthenticatedSub(){
        return this.authenticatedSub.asObservable();
    }
    getToken(){
        return this.token;
    }

    constructor(private http: HttpClient, private router: Router){}

    signupUser(email: string, password: string){

        const authData: AuthModel = {email: email, password: password};
        
        this.http.post('http://localhost:5124/api/auth/register', authData).subscribe(res => {
             this.router.navigate(['/login']);
        })
    }

    loginUser(email: string, password: string){
        const authData: AuthModel = {email: email, password: password};

        this.http.post<{accessToken: string, refreshToken: string, expiresIn: number}>('http://localhost:5124/api/auth/login/', authData)
            .subscribe({
                next: (res) => {
                    this.token = res.accessToken;
                    if(this.token) {
                        this.authenticatedSub.next(true);
                        this.isAuthenticated = true;
                        const now = new Date();
                        const expiresDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 100);
                        this.storeLoginDetails(this.token, expiresDate, authData.email);
                        this.router.navigate(['/data-entry']);
                    }   
                },
                error: (err)=>{
                    console.error('Login error', err)
                } 
            })
    }

    logout(email: string){
        
        const authData: LoginOutModel = {email: email};
        this.http.post<{message:string}>('http://localhost:5124/api/auth/logout/', authData)
            .subscribe({
                next:(res) => {
                    this.token = '';
                    this.isAuthenticated = false;
                    this.authenticatedSub.next(false);
                    clearTimeout(this.logoutTimer);
                    this.clearLoginDetails();
                    this.router.navigate(['/login']);
                },
                error: err => {
                    console.error('LogOut error', err)
                },
                complete: () => console.log("Observation complete")
            })
    }

    storeLoginDetails(token: string, expirationDate: Date, email: string){
        localStorage.setItem('token', token);
        localStorage.setItem('email', email);
        localStorage.setItem('expiresIn', expirationDate.toISOString());
    }

    clearLoginDetails(){
        console.log('clear local storage');
        localStorage.removeItem('token');
        localStorage.removeItem('email');
        localStorage.removeItem('expiresIn');
    }

    getLocalStorageData(){
        const token = localStorage.getItem('token');
        const expiresIn = localStorage.getItem('expiresIn');

        if(!token || !expiresIn){
            return;
        }
        return {
            'token': token,
            'expiresIn': new Date(expiresIn)
        }
    }

    authenticateFromLocalStorage(){
        const localStorageData = this.getLocalStorageData();
        if(localStorageData){
            const now = new Date();
            const expiresIn = localStorageData.expiresIn.getTime() - now.getTime();

            if(expiresIn > 0){
                this.token = localStorageData.token;
                this.isAuthenticated = true;
                this.authenticatedSub.next(true);
            }
        }
    }
}