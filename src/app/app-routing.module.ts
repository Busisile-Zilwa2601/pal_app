import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteGuard } from './shared/route-guard';
import { LoginComponent } from './login/login.component';
import { SignUpComponent } from './register/register.component';
import { PalDataComponent } from './pal-data/pal.component';

export const routes: Routes = [
    { path:'data-entry', component: PalDataComponent, canActivate: [RouteGuard]},
    { path: 'login', component: LoginComponent },
    { path:'sign-up', component: SignUpComponent},
    { path:'', redirectTo: 'login', pathMatch: 'full'}
];
