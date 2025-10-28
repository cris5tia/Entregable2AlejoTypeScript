"use strict";
class Calculadora {
    /* constructor */
    constructor(a, b) {
        this.a = a;
        this.b = b;
    }
    /* metodos */
    multiplicar() {
        return this.a * this.b;
    }
    dividir() {
        if (this.b === 0) {
            console.log("El programa no esta diseñado para responder este tipo de divisiones ");
            return 0;
        }
        return this.a / this.b;
    }
    sumar() {
        return this.a + this.b;
    }
    restar() {
        return this.a - this.b;
    }
    calcular(num, a, b) {
        switch (num) {
            case 1:
                return this.sumar();
            case 2:
                return this.restar();
            case 3:
                return this.multiplicar();
            case 4:
                return this.dividir();
            default:
                console.log("El numero ingresado no es correcto, por favor ingrese una opcion entre el 1 - 4.");
                return 0;
        }
    }
}
const calc = new Calculadora(2, 9);
console.log("Suma:", calc.calcular(1, 0, 0));
console.log("División:", calc.calcular(4, 0, 0));
console.log("Resta:", calc.calcular(2, 0, 0));
console.log("Multiplicación:", calc.calcular(3, 0, 0));
