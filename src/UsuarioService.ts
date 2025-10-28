import { Usuario } from "./Usuario";

export class UsuarioService{
    private usuarios: Usuario[] = [];

    /* metodos */
    crearUsuario(usuario: Usuario):void{
        this.usuarios.push(usuario);
        console.log(`El Aprendiz (${usuario.nombre}) ya fue creado y agregado a nuestro sistema.`);
    }
    desactivarUsuario(id: number):void{
        const usuario= this.usuarios.find(u=> u.id === id);
        if (usuario) {
            usuario.activo = false;
            console.log(`Lista de aprendices desactivados por comite.`)
            console.log(`El Aprendiz (${usuario.nombre}) esta desactivado de nuestro sistema, Su ID es (${usuario.id}.)`)
        }else{
            console.log(`Verifica el ID del aprendiz, este ID (${id}) no lo encontramos en nuestro sistema.`)
        }
    }
    listarActicvos():void{
        console.log(`Esta es la lista de los aprendices beneficiados APOYOS DE SOSTENIMIENTO REGULAR.`);
        const activos= this.usuarios.filter(u => u.activo);
        if (activos.length === 0){
            console.log(`Aun no hay aprendices activos.`);
        }else{
            activos.forEach(u =>
                console.log(`APRENDIZ ${u.id}: Nombre: (${u.nombre}) y Correo: (${u.correo}).`)
            )
        }
    }
}