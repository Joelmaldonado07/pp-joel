import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Producto } from '../modelos/producto.model';  

@Injectable({
  providedIn: 'root'
})
// Servicio que gestiona el carrito de compras
export class FavoritosService {
  // Creamos un BehaviorSubject que mantiene el estado del carrito como un arreglo de productos con cantidad
  private favoritosSubject = new BehaviorSubject <Producto []>([]);
  
  // Observable que permite suscribirse a los cambios del carrito
  favoritos$ = this.favoritosSubject.asObservable();

  // Método para agregar un producto al carrito
  agregarAFavorito(producto: Producto) {
    // Obtenemos el valor actual de favorito
    const favoritos = this.favoritosSubject.getValue();
    //Verifica si el producto ya existe en la lista por (ID)
    const existe= favoritos.find(p => p.id=== producto.id);
    //Si el producto no esta en la lista se agrega y se actualiza el estado de BehaviorSubject
    if (!existe) {
      this.favoritosSubject.next([...favoritos, producto]);
    }
  }

  // Método para eliminar un producto de favorito por su ID
  eliminarDeFavorito(productoId: number) {
    // Filtramos el producto que queremos eliminar
    const productos = this.favoritosSubject.getValue().filter(p => p.id !== productoId);
    // Actualizamos favorito sin ese producto
    this.favoritosSubject.next(productos);
  }
  // Método para vaciar completamente el favoritos
  vaciarFavoritos() {
    // Emitimos un arreglo vacío
    this.favoritosSubject.next([]);
  }
}