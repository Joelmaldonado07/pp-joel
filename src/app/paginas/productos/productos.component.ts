// Importaciones necesarias
import { Component } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritosService } from '../../servicios/favoritos.service';
import { Producto } from '../../modelos/producto.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

// Decorador del componente
@Component({
  selector: 'app-productos', // Selector para usar el componente en templates
  standalone: true, // Componente independiente (sin necesidad de estar en un módulo)
  imports: [CommonModule, RouterModule, FormsModule], // Módulos necesarios
  templateUrl: './productos.component.html', // Template HTML
  styleUrl: './productos.component.css' // Estilos CSS
})
export class ProductosComponent {
  textoFiltroActual: string = '';

  // Lista de productos disponibles (arreglo de objetos Producto)
  Productos: Producto[] = [
    {
      id: 1,
      nombre: 'Camisa Nike Tech',
      descripcion: 'Camisa de algodón 100% con tecnología Nike para mayor frescura y comodidad.',
      precio: 29.99,
      imagen: '/niketech.png',
      disponibilidad: true
    },
    {
      id: 2,
      nombre: 'Campera Urbana',
      descripcion: 'Campera acolchada ideal para climas fríos. Diseño moderno y urbano.',
      precio: 60.000,
      imagen: '/camperaa.png',
      disponibilidad: true
    },
    {
      id: 3,
      nombre: 'Campera BMW Motorsport',
      descripcion: 'Campera oficial BMW Motorsport, ideal para fanáticos del automovilismo.',
      precio: 18.000,
      imagen: '/bmw.png',
      disponibilidad: true
    },
    {
      id: 4,
      nombre: 'Chomba Clásica',
      descripcion: 'Chomba de algodón premium, perfecta para ocasiones casuales o semi-formales.',
      precio: 25.000,
      imagen: '/chombaa.png',
      disponibilidad: true
    },
    {
      id: 5,
      nombre: 'Remera BMW Vintage',
      descripcion: 'Remera estilo vintage con diseño exclusivo de BMW. Suave y cómoda.',
      precio: 29.99,
      imagen: '/bmwremera.png',
      disponibilidad: true
    },
    {
      id: 6,
      nombre: 'Camisa A+ Essentials',
      descripcion: 'Camisa básica A+ de algodón 100% para uso diario. Ligera y duradera.',
      precio: 15.000,
      imagen: '/a+.png',
      disponibilidad: true
    },
    {
      id: 7,
      nombre: 'Zapatila Jordan Air',
      descripcion: 'Zapatilla Jordan Air, ideal para amantes del básquet y la moda urbana.',
      precio: 135.000,
      imagen: '/jordann.png',
      disponibilidad: true
    },
    {
      id: 8,
      nombre: 'Zapatillas Air max 97',
      descripcion: 'Zapatilla Air max 97 con diseño deportivo y tela de secado rápido.',
      precio: 150.000,
      imagen: '/nike.png',
      disponibilidad: true
    },
    {
      id: 9,
      nombre: 'Zapatillas Furiosas ',
      descripcion: 'Zapatilla Furiosas muy comoda para caminar y con un diseño agresivo y moderno.',
      precio: 135.000,
      imagen: '/furiosas.png',
      disponibilidad: true
    },
  ];
// Arreglo que contiene los productos que se muestran tras aplicar el filtro
  ProductosFiltrados: Producto[] = [...this.Productos];
  // Inyección de servicios a través del constructor
  constructor(
    private carritoService: CarritoService,     // Servicio para manejar el carrito
    private favoritoService: FavoritosService   // Servicio para manejar favoritos
  ) {}
  //Metodo para filtrar productos segund el texto que el usuario escribe en el filtro
  buscar(){
    // Pasa el texto del filtro a minuusculas y elimina espacios al principio y al final
    const filtro = this.textoFiltroActual.toLocaleLowerCase().trim();
    if (!filtro) {
      //Si el filtro esta vacio muestra todos los productos
      this.ProductosFiltrados = [...this.Productos];
    } else {
      // Si hay texto,filtra los productos cuyo nombre o descripcion contienen textos
      this.ProductosFiltrados = this.Productos.filter(p => 
        p.nombre.toLocaleLowerCase().includes(filtro) ||
      p.descripcion.toLocaleLowerCase().includes(filtro)
    );
    }
  }
  // Método para agregar un producto al carrito
  agregar(producto: Producto) {
    this.carritoService.agregarAlCarrito(producto); // Llama al servicio
    alert('Producto agregado al carrito');          // Muestra alerta (UX básica)
  }

  // Método para agregar un producto a favoritos
  agregarAFav(producto: Producto) {
    this.favoritoService.agregarAFavorito(producto); // Llama al servicio
    alert('Producto agregado a favoritos');          // Muestra alerta
  }
  // Metodo para limpiar el filtro y mostrar nuevamente todos los productos
  limpiarFiltro(){
    this.textoFiltroActual = ''; //Limpia el texto del filtro
    this.buscar(); //Actualiza la lista para mostrar los productos
  }
}
