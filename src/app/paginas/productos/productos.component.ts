// Importa CommonModule que proporciona directivas comunes como *ngIf y *ngFor
import { CommonModule } from '@angular/common';
// Importa Component para definir un componente en Angular
import { Component } from '@angular/core';
// Importa RouterModule para poder usar funcionalidades de enrutamiento (como routerLink)
import { RouterModule } from '@angular/router';
// Importa el servicio del carrito que gestiona los productos agregados al carrito de compras
import { CarritoService } from '../../servicios/carrito.service';
// Importa el modelo Producto que define la estructura de un producto
import { Producto } from '../../modelos/producto.model';
// Importa el servicio de favoritos para gestionar los productos marcados como favoritos
import { FavoritosService } from '../../servicios/favoritos.service';
import { FormsModule } from '@angular/forms';

// Decorador @Component que define los metadatos del componente
@Component({
  // selector HTML que se usará para representar este componente
  selector: 'app-productos',

  // Define que este componente es standalone (no requiere un módulo Angular separado)
  standalone: true,

  // Módulos que se importan para usar dentro de este componente
  imports: [CommonModule, RouterModule, FormsModule],

  // Ruta al archivo HTML que define la vista del componente
  templateUrl: './productos.component.html',

  // Ruta al archivo CSS con los estilos específicos del componente
  styleUrl: './productos.component.css'
})

// Clase del componente ProductosComponent
export class ProductosComponent {
  textoFiltroActual: string = '';

  // Lista de productos que se mostrarán en la vista (debe completarse más abajo)
  Productos: Producto[] = [
    {
      id: 1,
      nombre: 'Honda Navi',
      descripcion: 'Es dinámica, moderna y deportiva, que cuenta con transmisión automática. Así como una tecnología denominada HET (Honda Eco Technology), que mejora la combustión y rendimiento de combustible; ayudando, a la duración del motor. ',
      precio: 2100000,
      imagen:'/navi.jpg',
      disponibilidad: true
    },
    {
      id: 2,
      nombre: 'Motomel s2 150cc',
      descripcion: 'Es una moto de calle con un motor monocilíndrico de 4 tiempos de 149,5 cm³ que produce 13,4 HP a 8500 rpm. Tiene una caja de 5 velocidades, sistema de refrigeración por aire, arranque eléctrico y por patada, y un consumo de combustible de 2,2 L/100 km. ',
      precio: 2300000,
      imagen:'/serie2ne.jpg',
      disponibilidad: true
    },
    {
      id: 3,
      nombre: 'Zanella rx 150cc',
      descripcion: 'Es la moto ideal para vos que estás comenzando a moverte en la ciudad. Ya sea tu primera o segunda moto y lo que buscas es conectarte, la RX 150 Z7 es tu mejor opción.',
      precio: 2250000,
      imagen:'/rx150.webp',
      disponibilidad: true
    },
    {
      id: 4,
      nombre: 'Honda Wave NF',
      descripcion: 'Es una motocicleta de bajo cilindraje, conocida por su eficiencia en el consumo de combustible y su diseño práctico para el uso diario.',
      precio: 1600000,
      imagen:'/hondawavenf.png',
      disponibilidad: true
    },
    {
      id: 5,
      nombre: 'Motomel Sirius 250cc',
      descripcion: 'La Sirius 250 ofrece un motor solvente para ciudad y algunas rutas, un estilo moderno y equipamiento completo (luces LED, tablero digital, alarma).',
      precio: 2900000,
      imagen:'/motomelsirius.jpg',
      disponibilidad: true
    },
    {
      id: 6,
      nombre: 'Yamaha XTZ 150cc',
      descripcion: 'La XTZ 150 es una opción sólida para quienes buscan una moto ligera y versátil, con equipamiento moderno y capacidad para transitar tanto en ciudad como en caminos sin asfaltar.',
      precio: 4200000,
      imagen:'/xtz150ne.png',
      disponibilidad: true
    },
    {
      id: 7,
      nombre: 'Yamaha YBR 125 Z',
      descripcion: 'Es una moto urbana confiable, económica y versátil, ideal para el uso diario. Su motor sencillo, buen consumo, freno a disco delantero, tablero con indicador de marcha.',
      precio: 2150000,
      imagen:'/ybr125z.jpg',
      disponibilidad: true
    },
    {
      id: 8,
      nombre: 'Skua Adventure 250cc',
      descripcion: 'Se destaca por su completo equipamiento de viaje y estética robusta, sobre una base fiable y económica. Ideal para quienes buscan iniciar travesías con una moto preparada de serie.',
      precio: 3200000,
      imagen:'/skua250adventure.png',
      disponibilidad: true
    },
  ];

  // Arreglo que contiene los productos que se muestran tras aplicar el filtro // Inicialmente contiene todos
  ProductosFiltrados: Producto[] = [...this.Productos];
  constructor(private CarritoService: CarritoService, private FavoritosService: FavoritosService) {}
  // Metodo para filtrar productos segund el texto que el usuario escribe en el filtro
  buscar(){
    // Pasa el texto del filtro a minusculas y elimina espacios al principio y al final
    const filtro = this.textoFiltroActual.toLowerCase().trim();
    if (!filtro) {
      // Si el filtro esta vacio, muestra todos los productos
      this.ProductosFiltrados = [...this.Productos];
    } else {
      // Si hay texto, filtra los productos cuyo nombre o descripcion contienen ese texto
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes(filtro) ||
        p.descripcion.toLowerCase().includes(filtro)
      );
    }
  }
    agregar(producto: Producto){
      this.CarritoService.agregarAlCarrito(producto);
      alert('Producto agregado al carrito');
    }

    agregarAFavoritos(producto: Producto) {
      //Llama al metodo del servicio para agregar el producto favoritos
      this.FavoritosService.agregarAFavoritos(producto);

      // Muestra un mensjae de confirmacion al usuario
      alert('Producto agregado a favoritos');
    }
    // Metodo para limpiar el filtro y mostrar nuevamente todos los productos 
    limpiarFiltro(){
      this.textoFiltroActual = ''; // Limpia el texto del filtro
      this.buscar(); // Actualiza la lista para mostrar todos los productos
    }
}
