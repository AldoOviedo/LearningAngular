import { Routes } from '@angular/router';
import { AddComponent } from './pages/add-component/add-component';
import { ProfileComponent } from './pages/profile-component/profile-component';
import { DashboardComponent } from './pages/dashboard-component/dashboard-component';
import { HomeComponent } from './pages/home-component/home-component';
import { TemplateBasics } from './pages/template-basics/template-basics';
import { AsyncLab } from './pages/async-lab/async-lab';
import { ProductDisplayLab } from './pages/product-display-lab/product-display-lab';
import { Simplelab } from './simplelab/simplelab';



export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'test', component: AddComponent},
    {path: 'profile', component: ProfileComponent},
    {path: 'dashboard', component: DashboardComponent},
    {path: 'template', component: TemplateBasics},
    {path: 'async-lab', component: AsyncLab},
    {path: 'products', component: ProductDisplayLab},
    {path: 'simple', component: Simplelab}
];
