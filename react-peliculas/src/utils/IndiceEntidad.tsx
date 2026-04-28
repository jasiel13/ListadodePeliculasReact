import axios, { AxiosResponse } from "axios";
import { ReactElement, useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import Button from './Button';
import ListadoGenerico from './ListadoGenerico'
import Paginacion from "./Paginacion";
import confirmar from "./Confirmar";

// Componente genérico para listar entidades con paginación
export default function IndiceEntidad<T>(props: indiceEntidadProps<T>) {

    // Estado para la lista de entidades
    const [entidades, setEntidades] = useState<T[]>();

    // Total de páginas calculadas
    const [totalDePaginas, setTotalDePaginas] = useState(0);

    // Cantidad de registros por página
    const [recordsPorPagina, setRecordsPorPagina] = useState(10);

    // Página actual
    const [pagina, setPagina] = useState(1);

    // Se ejecuta cuando cambia la página o el tamaño de página
    useEffect(() => {
        cargarDatos();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pagina, recordsPorPagina])

    // Carga datos desde la API con paginación
    function cargarDatos() {
        axios.get(props.url, {
            params: { pagina, recordsPorPagina } // Envía parámetros al backend
        })
            .then((respuesta: AxiosResponse<T[]>) => {

                // Obtiene total de registros desde headers
                const totalDeRegistros =
                    parseInt(respuesta.headers['cantidadtotalregistros'], 10);

                // Calcula total de páginas
                setTotalDePaginas(Math.ceil(totalDeRegistros / recordsPorPagina));

                // Guarda los datos recibidos
                setEntidades(respuesta.data);
            })
    }

    // Elimina un registro por id
    async function borrar(id: number) {
        try {
            await axios.delete(`${props.url}/${id}`)

            // Recarga datos después de borrar
            cargarDatos();
        }
        catch (error) {
            // Muestra error en consola
            console.log(error.response.data);
        }
    }

    // Renderiza botones de editar y borrar
    const botones = (urlEditar: string, id: number) => <>
        {/* Navega a la pantalla de edición */}
        <Link className="btn btn-sm btn-success" to={urlEditar}>Editar</Link>

        {/* Confirma antes de borrar */}
        <Button
            onClick={() => confirmar(() => borrar(id)) }
            className="btn btn-danger">Borrar</Button>
    </>
       
    return (
        <>
            {/* Título dinámico */}
            <h3>{props.titulo}</h3>

            {/* Botón para crear nueva entidad */}
            <Link className="btn btn-primary" to={props.urlCrear}>
                Crear {props.nombreEntidad}
            </Link>

            {/* Selector de registros por página */}
            <div className="form-group" style={{ width: '150px' }}>
                <label>Registros por página:</label>
                <select
                    className="form-control"
                    defaultValue={10}
                    onChange={e => {
                        setPagina(1); // Reinicia a página 1
                        setRecordsPorPagina(parseInt(e.currentTarget.value, 10))
                    }}>
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                </select>
            </div>

            {/* Componente de paginación */}
            <Paginacion 
                cantidadTotalDePaginas={totalDePaginas}
                paginaActual={pagina} 
                onChange={nuevaPagina => setPagina(nuevaPagina)} 
            />

            {/* Listado genérico para manejar loading o vacío */}
            <ListadoGenerico listado={entidades}>
                <table className="table table-striped">
                    {/* Renderiza contenido personalizado */}
                    {props.children(entidades!, botones)}
                </table>
            </ListadoGenerico>
        </>
    )
}

// Interface de las props
interface indiceEntidadProps<T> {
    url: string; // Endpoint de la API
    urlCrear: string; // Ruta para crear
    children(
        entidades: T[],
        botones: (urlEditar: string, id: number) => ReactElement
    ): ReactElement; // Render dinámico de la tabla
    titulo: string; // Título de la página
    nombreEntidad: string; // Nombre de la entidad
}