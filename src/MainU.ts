import { Usuario } from "./Usuario";
import { UsuarioService } from "./UsuarioService";

const service= new UsuarioService();

service.crearUsuario({id: 11, nombre: `Gimbuel`, correo: `gimbuel32@gmail.com`, activo: true})
service.crearUsuario({id: 22, nombre: `Cristian`, correo: `cristian33@gmail.com`, activo: true})
service.crearUsuario({id: 33, nombre: `Cuevas`, correo: `cuevas232@gmail.com`, activo: true})
service.crearUsuario({id: 44, nombre: `David`, correo: `david52@gmail.com`, activo: true})

service.desactivarUsuario(11);
service.desactivarUsuario(22);
service.desactivarUsuario(33);
service.desactivarUsuario(44);
service.listarActicvos();