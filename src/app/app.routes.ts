import { Routes } from '@angular/router';
import { Galeria } from './galeria/galeria';
import { Contacto } from './contacto/contacto';
import { Acercade } from './acercade/acercade';
import { Admin } from './admin/admin';
import { adminRoutes } from './admin/admin.routes';

export const routes: Routes = [
    {path:'', redirectTo:'/galeria', pathMatch:'full'},
    {path: 'galeria', component: Galeria},
    {path: 'contacto', component: Contacto},
    {path: 'acercade', component: Acercade},
    {path: 'admin', component: Admin, children: adminRoutes}
];
