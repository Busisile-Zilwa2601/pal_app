import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './login/login.component';
import { SignUpComponent } from './register/register.component';
import { PalDataComponent } from './pal-data/pal.component';
import { DxBulletModule, DxTemplateModule  } from 'devextreme-angular';
import { DxDataGridModule, DxDataGridTypes } from 'devextreme-angular/ui/data-grid';

@NgModule({
    declarations: [
    ],
    imports: [
        AppComponent,
        HeaderComponent,
        LoginComponent,
        SignUpComponent,
        PalDataComponent,
        BrowserModule,
        ReactiveFormsModule,
        HttpClientModule,
        DxDataGridModule,
        DxTemplateModule,
        DxBulletModule,
    ],
})
export class AppModule { }