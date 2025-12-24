import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Product } from './pages/product/product';
import { Singleview } from './pages/singleview/singleview';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';


export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path:'home',component:Home},
    {path:'product',component:Product},
    {path:'singleview/:titleid',component:Singleview},
    {path:'contact',component:Contact},
    {path:'about',component:About}
    
];
