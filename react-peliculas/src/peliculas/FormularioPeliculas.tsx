import { Form, Formik, FormikHelpers } from "formik";
import { peliculaCreacionDTO } from "./peliculas.model";
import * as Yup from 'yup'
import FormGroupText from "../utils/FormGroupText";
import FormGroupCheckbox from "../utils/FormGroupCheckbox";
import FormGroupFecha from "../utils/FormGroupFecha";
import FormGroupImagen from "../utils/FormGroupImagen";
import Button from "../utils/Button";
import { Link } from "react-router-dom";
import SelectorMultiple, { selectorMultipleModel } from "../utils/SelectorMultiple";
import { generoDTO } from "../generos/generos.model";
import { useState } from "react";
import { cineDTO } from "../cines/cines.model";
import TypeAheadActores from "../actores/TypeheadActores";
import { actorPeliculaDTO } from "../actores/actores.model";

// Componente de formulario completo para crear/editar películas
export default function FormularioPeliculas(props: formularioPeliculasProps) {

    // Estado para manejar géneros seleccionados y no seleccionados (conversión a modelo del selector)
    const [generosSeleccionados, setGenerosSeleccionados] = useState(mapear(props.generosSeleccionados));
    const [generosNoSeleccionados, setGenerosNoSeleccionados] = useState(mapear(props.generosNoSeleccionados));

    // Estado para manejar cines seleccionados y no seleccionados
    const [cinesSeleccionados, setCinesSeleccionados] = useState(mapear(props.cinesSeleccionados));
    const [cinesNoSeleccionados, setCinesNoSeleccionados] = useState(mapear(props.cinesNoSeleccionados));

    // Estado para manejar actores seleccionados
    const [actoresSeleccionados, setActoresSeleccionados] = useState<actorPeliculaDTO[]>(props.actoresSeleccionados)
    
    // Función auxiliar que convierte un array de objetos con id/nombre al modelo del SelectorMultiple
    function mapear(arreglo: {id: number, nombre: string}[]): selectorMultipleModel[]{
        return arreglo.map(valor => {
            return {llave: valor.id, valor: valor.nombre}  // Convierte {id, nombre} a {llave, valor}
        })
    }

    return (
        <Formik
            initialValues={props.modelo}  // Valores iniciales de la película (vacío para crear, lleno para editar)
            onSubmit={(valores, acciones) => {
                // Antes de enviar, se extraen solo los IDs de géneros seleccionados
                valores.generosIds = generosSeleccionados.map(valor => valor.llave);
                // Extrae IDs de cines seleccionados
                valores.cinesIds = cinesSeleccionados.map(valor => valor.llave);
                // Asigna los actores seleccionados con sus personajes
                valores.actores = actoresSeleccionados;
                // Llama al callback del padre con los valores procesados
                props.onSubmit(valores, acciones);
            }}
            // Esquema de validación con Yup
            validationSchema={Yup.object({
                titulo: Yup.string()
                    .required('Este campo es requerido')  // Título es obligatorio
                    .primeraLetraMayuscula()  // Validación personalizada: primera letra mayúscula
            })}
        >
            {formikProps => (
                <form onSubmit={formikProps.handleSubmit}>
                   
                    <FormGroupText label="Título" campo="titulo" />
                    <FormGroupCheckbox label="En cines" campo="enCines" />
                    <FormGroupText label="Trailer" campo="trailer" />
                    <FormGroupFecha campo="fechaLanzamiento" label="Fecha Lanzamiento" />
                    <FormGroupImagen campo="poster" label="Poster" imagenURL={props.modelo.posterURL} />

                    {/* Selector múltiple para géneros */}
                    <div className="form-group">
                        <label>Géneros:</label>
                        <SelectorMultiple 
                            seleccionados={generosSeleccionados}
                            noSeleccionados={generosNoSeleccionados}
                            onChange={(seleccionados, noSeleccionados) => {
                                setGenerosSeleccionados(seleccionados)
                                setGenerosNoSeleccionados(noSeleccionados);
                            }}
                        />
                    </div>

                    {/* Selector múltiple para cines */}
                    <div className="form-group">
                        <label>Cines:</label>
                        <SelectorMultiple 
                            seleccionados={cinesSeleccionados}
                            noSeleccionados={cinesNoSeleccionados}
                            onChange={(seleccionados, noSeleccionados) => {
                                setCinesSeleccionados(seleccionados)
                                setCinesNoSeleccionados(noSeleccionados);
                            }}
                        />
                    </div>

                    {/* Componente TypeAhead para búsqueda y selección de actores */}
                    <div className="form-group">
                            <TypeAheadActores 
                                onAdd={actores => {
                                    setActoresSeleccionados(actores);  // Añade actor seleccionado
                                }}
                                onRemove={actor => {
                                    // Filtra el actor a eliminar
                                    const actores = actoresSeleccionados.filter(x => x !== actor);
                                    setActoresSeleccionados(actores);
                                }}
                                actores={actoresSeleccionados}
                                // Renderizado personalizado para cada actor (permite asignar personaje)
                                listadoUI={(actor: actorPeliculaDTO) => 
                                <>
                                    {actor.nombre} / 
                                    <input placeholder="Personaje" 
                                        type="text" value={actor.personaje} 
                                        onChange={e => {
                                            // Encuentra el índice del actor en el array
                                            const indice = actoresSeleccionados.findIndex(x => x.id === actor.id);
                                            // Crea copia del array y actualiza el personaje
                                            const actores = [...actoresSeleccionados];
                                            actores[indice].personaje = e.currentTarget.value;
                                            setActoresSeleccionados(actores);
                                        }}
                                    />
                                </>}
                            />
                    </div>

                    
                    <Button disabled={formikProps.isSubmitting} type="submit">
                        Guardar
                    </Button>
                    <Link className="btn btn-sm btn-secondary" to="/">Cancelar</Link>
                </form>
            )}
        </Formik>
    )
}

// Interfaz que define todas las propiedades que recibe el formulario
interface formularioPeliculasProps {
    modelo: peliculaCreacionDTO;                                    // Datos de la película (creación o edición)
    onSubmit(valores: peliculaCreacionDTO, acciones: FormikHelpers<peliculaCreacionDTO>): void; // Callback al enviar
    generosSeleccionados: generoDTO[];                              // Géneros ya asignados a la película
    generosNoSeleccionados: generoDTO[];                            // Géneros disponibles NO asignados
    cinesSeleccionados: cineDTO[];                                  // Cines ya asignados a la película
    cinesNoSeleccionados: cineDTO[];                                // Cines disponibles NO asignados
    actoresSeleccionados: actorPeliculaDTO[];                       // Actores ya asignados con sus personajes
}

export {}