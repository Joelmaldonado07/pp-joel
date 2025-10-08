import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Oferta } from '../../modelos/oferta.model';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritosService } from '../../servicios/favoritos.service';

@Component({
  selector: 'app-ofertas',
  imports: [CommonModule, RouterModule],
  templateUrl: './ofertas.component.html',
  styleUrl: './ofertas.component.css'
})
export class OfertasComponent {
  Ofertas: Oferta[] = [
    {
      id: 1,
      nombre: 'Camisa básica blanca',
      descripcion: 'Camisa de algodón 100%, fresca y cómoda para uso diario.',
      precio: 29.99,
      imagen: '/sst.png',
      disponibilidad: true
    },
    {
      id: 2,
      nombre: 'Camisa estampada urbana',
      descripcion: 'Camisa moderna con estampado urbano, ideal para ocasiones casuales.',
      precio: 34.99,
      imagen: '/ph.png',
      disponibilidad: true
    },
    {
      id: 3,
      nombre: 'Camisa rayada clásica',
      descripcion: 'Camisa elegante de algodón con diseño de rayas finas, perfecta para oficina.',
      precio: 39.99,
      imagen: '/ssst.png',
      disponibilidad: true
    },
    {
      id: 4,
      nombre: 'Zapatillas Nike Shox',
      descripcion: 'Zapatillas deportivas Nike Shox con sistema de amortiguación para alto rendimiento.',
      precio: 89.99,
      imagen: '/shock.png',
      disponibilidad: true
    },
    {
      id: 5,
      nombre: 'Zapatillas Nike Vapormax',
      descripcion: 'Nike Vapormax, diseño innovador con suela de aire para máximo confort.',
      precio: 149.99,
      imagen: '/vapormax.png',
      disponibilidad: true
    },
    {
      id: 6,
      nombre: 'Zapatillas Nike Vaporfly',
      descripcion: 'Modelo Vaporfly con tecnología de alto rendimiento, ideal para runners.',
      precio: 159.99,
      imagen: '/vapper.png',
      disponibilidad: true
    }
  ];
 constructor(private carritoService: CarritoService, private favoritoService: FavoritosService){}
    agregar(oferta:Oferta){
      this.carritoService.agregarAlCarrito(oferta);
      alert('Producto agregado al carito');
  }
   agregarAFav(oferta:Oferta){
      this.favoritoService.agregarAFavorito(oferta);
      alert('Producto agregado al favorito');
  }
}
