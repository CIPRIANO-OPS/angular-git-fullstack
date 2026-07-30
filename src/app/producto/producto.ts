import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-producto',
  imports: [FormsModule],
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})
export class Producto {
   ///atributos
   nombre: string;
   precio: number;
   stock: number;
   descripcion: string;
   imagen: string;
   estado: boolean;
   
   //base de datos temporal
   productos: any[]=[]
   //constructor
   constructor() {
      this.nombre = '';
      this.precio = 0;
      this.stock = 0;
      this.descripcion = '';
      this.imagen = '';
      this.estado = false;
   }
   //metodo o funciones
   funGuardar(){
      this.productos.push({
         nombre: this.nombre,
         precio: this.precio,
         stock: this.stock,
         descripcion: this.descripcion,
         imagen: this.imagen,
         estado: this.estado
      });
   }   
}
