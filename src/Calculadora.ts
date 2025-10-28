class Calculadora {
    a: number;
    b: number;
    /* constructor */
    constructor(a:number,b:number){
        this.a=a;
        this.b=b;
    }
    /* metodos */
    multiplicar():number {
        return this.a * this.b;
    }
    dividir():number {
        if (this.b === 0) {
            console.log("El programa no esta diseñado para responder este tipo de divisiones ");
            return 0;
        }
        return this.a / this.b;
    }
    sumar():number {
        return this.a + this.b;
    }
    restar():number {
        return this.a - this.b;
    }
    calcular(num: number, a: number, b: number): number {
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

const calc = new Calculadora(2,9);
console.log("Suma:", calc.calcular(1, 0, 0));
console.log("División:", calc.calcular(4, 0, 0));
console.log("Resta:", calc.calcular(2, 0, 0));
console.log("Multiplicación:", calc.calcular(3, 0, 0));

