import axios from "axios";
import Swal from "sweetalert2";
import Button from "../utils/Button";
import confirmar from "../utils/Confirmar";
import { urlCuentas } from "../utils/endpoints";
import IndiceEntidad from "../utils/IndiceEntidad";
import { usuarioDTO } from "../auth/auth.model";

// Componente para listar usuarios y gestionar roles (admin)
export default function IndiceUsuarios() {

    // Hace admin a un usuario
    async function hacerAdmin(id: string) {
        await editarAdmin(`${urlCuentas}/hacerAdmin`, id);
    }

    // Remueve permisos de admin
    async function removerAdmin(id: string) {
        await editarAdmin(`${urlCuentas}/removerAdmin`, id);
    }

    // Función reutilizable para cambiar rol
    async function editarAdmin(url: string, id: string) {

        // Envía el id al backend
        await axios.post(url, JSON.stringify(id),
            {
                headers: { 'Content-Type': 'application/json' }
            }
        )

        // Muestra alerta de éxito
        Swal.fire({
            title: 'Exito',
            text: 'Operación realizada con éxito',
            icon: 'success'
        })
    }

    return (
        <IndiceEntidad<usuarioDTO>
            // Endpoint para obtener usuarios
            url={`${urlCuentas}/listadoUsuarios`}

            // Título de la página
            titulo="Usuarios"

            // Ruta para crear usuario
            urlCrear="/usuarios/crear"

            // Nombre de la entidad
            nombreEntidad="Usuario" 
        >
            {usuarios => <>
                <thead>
                    <tr>
                        <th></th>
                        <th>Nombre</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Recorre la lista de usuarios */}
                    {usuarios?.map(usuario => <tr key={usuario.id}>
                        <td>
                            {/* Botón para hacer admin con confirmación */}
                            <Button
                                onClick={() => confirmar(
                                    () => hacerAdmin(usuario.id),
                                    `¿Desea hacer a ${usuario.email} admin?`,
                                    'Realizar')}>
                                Hacer Admin
                            </Button>

                            {/* Botón para remover admin */}
                            <Button 
                                className="btn btn-danger" 
                                style={{ marginLeft: '1rem' }}
                                onClick={() => confirmar(
                                    () => removerAdmin(usuario.id),
                                    `¿Desea remover a ${usuario.email} como admin?`,
                                    'Realizar')}>
                                Remover Admin
                            </Button>
                        </td>

                        {/* Muestra email del usuario */}
                        <td>
                            {usuario.email}
                        </td>
                    </tr>)}
                </tbody>
            </>}
        </IndiceEntidad>
    )
}