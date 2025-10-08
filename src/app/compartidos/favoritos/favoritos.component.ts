// favoritos.component.ts
import { Component, OnInit } from '@angular/core';
import { FavoritosService} from '../../servicios/favoritos.service';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto } from '../../modelos/producto.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.component.html',
  standalone: true,
  imports: [CommonModule,RouterModule,FormsModule],
})
export class FavoritosComponent implements OnInit {
productosFavoritos: Producto[] = [];

// Constructor del componente: se inyectan los servicios de favoritos y carrito
constructor(
  private favoritosService: FavoritosService,private carritoService: CarritoService     
) {}

ngOnInit(): void {
  this.favoritosService.favoritos$.subscribe((productos) => {
    this.productosFavoritos = productos;
  });
}

// Método para eliminar un producto de la lista de favoritos
eliminarFavorito(productoId: number) {
  // Llama al servicio para eliminar el producto por su ID
  this.favoritosService.eliminarDeFavorito(productoId);
}

// Método para agregar un producto al carrito de compras
agregarAlCarrito(producto: Producto) {
  // Llama al servicio del carrito para actualizar la cantidad del producto,
  // sumando 1 a la cantidad actual
  this.carritoService.agregarAlCarrito(producto);
}

}