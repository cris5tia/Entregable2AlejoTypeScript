import { Producto } from "./Productos";
import { Inventario } from "./Inventario";

const inventario = new Inventario();
console.log(`Esta es el inventario de la tienda "SUPERKICK".`)
inventario.agregarProducto(new Producto(109, "lentejas",5,1));
inventario.agregarProducto(new Producto(527, "arrozz",10,2));
inventario.agregarProducto(new Producto(438, "frijoles",4,3));

inventario.listaProducto();
console.log("Total de todos los productos:", inventario.total()+`mil.`);
inventario.buscarNombre(`arrozz`);