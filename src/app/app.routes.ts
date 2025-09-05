import { Routes } from '@angular/router';
import { InicioComponent } from './componentes/inicio/InicioComponent';
import { LoginComponent } from './componentes/login/LoginComponent';
import { RegistroComponent } from './componentes/registro/RegistroComponent';


export const routes: Routes = [
    { path:'', component: InicioComponent},
    { path: 'login', component: LoginComponent},
    { path: 'registro', component: LoginComponent},
    { path: "**", pathMatch: "full", redirectTo: ""}
];
