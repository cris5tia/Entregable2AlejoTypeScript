"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inventario = void 0;
class Inventario {
    /* constructor */
    constructor() {
        this.productos = [];
    }
    /* metodos */
    agregarProducto(producto) {
        this.productos.push(producto);
    }
    buscarNombre(nombre) {
        const producto = this.productos.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
        if (producto) {
            console.log(`El prodcuto (${producto.nombre}) SI esta registrado en nuestro inventario y su ID es (${producto.id}). `);
            return producto;
        }
        else {
            console.log(`El prodcuto (${nombre}) NO esta registrado en nuestro inventario.`);
            return undefined;
        }
    }
    listaProducto() {
        this.productos.forEach((p) => {
            console.log(`Este es el id : ${p.id}, Nombre: ${p.nombre}, Precio: ( $${p.precio} ) y el stock: ${p.stock}`);
        });
    }
    total() {
        return this.productos.reduce((total, p) => total + p.precio * p.stock, 0);
    }
}
exports.Inventario = Inventario;
