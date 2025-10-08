
import { Routes } from '@angular/router';
import { InicioComponent } from './paginas/inicio/inicio.component';
import { ProductosComponent } from './paginas/productos/productos.component';
import { OfertasComponent } from './paginas/ofertas/ofertas.component';
import { ContactoComponent } from './paginas/contacto/contacto.component';
import { CarritoComponent } from './compartidos/carrito/carrito.component';
import { CompraComponent } from './paginas/compra/compra.component';
import { FavoritosComponent } from './compartidos/favoritos/favoritos.component';
import { InicioSesionComponent } from './auth/inicio-sesion/inicio-sesion.component';

export const routes: Routes = [
{path: 'inicio', component: InicioComponent},
{path: 'productos', component: ProductosComponent},
{path: 'ofertas', component: OfertasComponent},
{path: 'carrito', component: CarritoComponent},
{path: 'contacto', component: ContactoComponent},
{path: 'compra', component: CompraComponent},
{path: 'favoritos', component: FavoritosComponent},
{path: 'iniciosesion', component: InicioSesionComponent},
{path: '', redirectTo: 'inicio', pathMatch: 'full'},
{path: '**', redirectTo: 'inicio'},


];

