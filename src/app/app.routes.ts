import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { MenuComponent } from './components/menu/menu.component';
import { FacialSearchComponent } from './components/facial-search/facial-search.component';
import { BiagraphicalSearchComponent } from './components/biagraphical-search/biagraphical-search.component';
import { ResultSearchComponent } from './components/result-search/result-search.component';
import { PinComponent } from './components/pin/pin.component';

export const routes: Routes = [
    {
        path: '',
        component: LoginComponent
    },
    {
        path: 'menu',
        component: MenuComponent
    },
    {
        path: 'facial-search',
        component: FacialSearchComponent,
    },
    {
        path: 'facial-search',
        component: FacialSearchComponent,
    },
    {
        path: 'biographical-search',
        component: BiagraphicalSearchComponent,
    },
    {
        path: 'result-search',
        component: ResultSearchComponent,
    },
    {
        path: 'pin',
        component: PinComponent
    }
];
