import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { About } from './components/about/about';
import { AddProduct } from './components/add-product/add-product';
import { Admin } from './components/admin/admin';
import { ProductInfo } from './components/product-info/product-info';
import { Signup } from './components/signup/signup';
import { Signin } from './components/signin/signin';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: "", component:Home},
    { path: "products", component:Products},
    { path: "about", component:About},
    { path:"addProduct", component:AddProduct, canActivate:[authGuard]},
    { path:"admin", component:Admin, canActivate:[authGuard]},
    { path:"productInfo/:id", component:ProductInfo},
    { path:"editProduct/:id", component:AddProduct, canActivate:[authGuard]},
    { path:"signup", component:Signup},
    { path:"signin", component:Signin}
];
