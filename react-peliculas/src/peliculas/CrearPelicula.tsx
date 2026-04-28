import axios, { AxiosResponse } from "axios";
import { cineDTO } from "../cines/cines.model";
import { generoDTO } from "../generos/generos.model";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cargando from "../utils/Cargando";
import { urlPeliculas } from "../utils/endpoints";
import { convertirPeliculaAFormData } from "../utils/formDataUtils";
import MostrarErrores from "../utils/MostrarErrores";
import FormularioPeliculas from "./FormularioPeliculas";
import { peliculaCreacionDTO, peliculasPostGetDTO } from "./peliculas.model";

// Componente para crear una nueva película
export default function CrearPeliculas() {

    // Listas de selección (generos y cines)
    const [generosNoSeleccionados, setGenerosNoSeleccionados] = useState<generoDTO[]>([]);
    const [cinesNoSeleccionados, setCinesNoSeleccionados] = useState<cineDTO[]>([]);

    // Controla si ya cargaron los datos iniciales
    const [cargado, setCargado] = useState(false);

    // Hook para navegación
    const navigate = useNavigate();

    // Manejo de errores del backend
    const [errores, setErrores] = useState<string[]>([]);
   
    useEffect(() => {

        // Obtiene datos necesarios para el formulario (géneros y cines)
        axios.get(`${urlPeliculas}/postget`)
        .then((respuesta: AxiosResponse<peliculasPostGetDTO>) => {

            // Guarda listas en estado
            setGenerosNoSeleccionados(respuesta.data.generos);
            setCinesNoSeleccionados(respuesta.data.cines);

            // Marca como cargado
            setCargado(true);
        })

    }, [])

    // Función para crear película
    async function crear(pelicula: peliculaCreacionDTO){
        try {

            // Convierte el modelo a FormData (para archivos)
            const formData = convertirPeliculaAFormData(pelicula);

            // Envía POST al backend
            await axios({
                method: 'post',
                url: urlPeliculas,
                data: formData,
                headers: {'Content-Type': 'multipart/form-data'}
            }).then((respuesta: AxiosResponse<number>) => {

                // Redirige al detalle de la película creada
                navigate(`/pelicula/${respuesta.data}`);
            })

        }
        catch(error) {

            // Guarda errores para mostrarlos en UI
            setErrores(error.response.data);
        }
    }

    return (
        <>
            {/* Título */}
            <h3>Crear Película</h3>

            {/* Muestra errores si existen */}
            <MostrarErrores errores={errores} />

            {/* Si ya cargó la info inicial, muestra el formulario */}
            {cargado ?  
                <FormularioPeliculas
                    actoresSeleccionados={[]} // Inicialmente vacío
                    cinesNoSeleccionados={cinesNoSeleccionados}
                    cinesSeleccionados={[]}
                    generosNoSeleccionados={generosNoSeleccionados}
                    generosSeleccionados={[]}

                    // Modelo inicial del formulario
                    modelo={{ titulo: '', enCines: false, trailer: '' }}

                    // Acción al enviar formulario
                    onSubmit={async valores => crear(valores)}
                /> 
                : 
                <Cargando /> // Loading mientras carga datos
            }
        </>
    )
}