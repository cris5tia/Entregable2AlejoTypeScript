import { Producto } from "./Productos";

export class Inventario {
  productos: Producto[];
  /* constructor */
  constructor(){
    this.productos= [];
  }
  /* metodos */
  agregarProducto(producto:Producto):void{
    this.productos.push(producto);
  }
  buscarNombre(nombre:string): Producto | undefined{
    const producto= this.productos.find(p=>p.nombre.toLowerCase()===nombre.toLowerCase());
    if (producto) {
        console.log(`El prodcuto (${producto.nombre}) SI esta registrado en nuestro inventario y su ID es (${producto.id}). `);
        return producto;
    }else{
        console.log(`El prodcuto (${nombre}) NO esta registrado en nuestro inventario.`);
        return undefined;
    }
  }
  listaProducto():void{
    this.productos.forEach((p) =>{
      console.log(`Este es el id : ${p.id}, Nombre: ${p.nombre}, Precio: ( $${p.precio} ) y el stock: ${p.stock}`);
    });
  }
  total():number{
    return this.productos.reduce((total, p) => total + p.precio * p.stock, 0);
  }
}
