import axios, { AxiosResponse } from "axios";
import { Field, Formik } from "formik";
import { generoDTO } from "../generos/generos.model";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "../utils/Button";
import { urlGeneros, urlPeliculas } from "../utils/endpoints";
import ListadoPeliculas from "./ListadoPeliculas";
import { peliculaDTO } from "./peliculas.model";
import Paginacion from './../utils/Paginacion'

// Componente para filtrar películas
export default function FiltroPeliculas() {

    // Valores iniciales del formulario
    const valorInicial: filtroPeliculasForm = {
        titulo: '',
        generoId: 0,
        proximosEstrenos: false,
        enCines: false,
        pagina: 1,
        recordsPorPagina: 10
    }

    // Estados
    const [generos, setGeneros] = useState<generoDTO[]>([]);
    const [peliculas, setPeliculas] = useState<peliculaDTO[]>([]);
    const [totalDePaginas, setTotalDePaginas] = useState(0);

    // Hooks de navegación
    const navigate = useNavigate();
    const query = new URLSearchParams(useLocation().search);

    // Carga géneros al iniciar
    useEffect(() => {
        axios.get(`${urlGeneros}/todos`)
            .then((respuesta: AxiosResponse<generoDTO[]>) => {
                setGeneros(respuesta.data);
            })
    }, [])

    // Lee parámetros de la URL y ejecuta búsqueda
    useEffect(() => {

        // Asigna valores desde query string
        if (query.get('titulo')) {
            valorInicial.titulo = query.get('titulo')!;
        }

        if (query.get('generoId')) {
            valorInicial.generoId = parseInt(query.get('generoId')!, 10);
        }

        if (query.get('proximosEstrenos')) {
            valorInicial.proximosEstrenos = true;
        }

        if (query.get('enCines')) {
            valorInicial.enCines = true;
        }

        if (query.get('pagina')) {
            valorInicial.pagina = parseInt(query.get('pagina')!, 10);
        }

        // Ejecuta búsqueda inicial
        buscarPeliculas(valorInicial);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // Llama al backend para filtrar películas
    function buscarPeliculas(valores: filtroPeliculasForm) {

        // Actualiza la URL con filtros
        modificarURL(valores);

        axios.get(`${urlPeliculas}/filtrar`, { params: valores })
            .then((respuesta: AxiosResponse<peliculaDTO[]>) => {

                // Obtiene total de registros desde headers
                const totalDeRegistros =
                    parseInt(respuesta.headers['cantidadtotalregistros'], 10);

                // Calcula total de páginas
                setTotalDePaginas(
                    Math.ceil(totalDeRegistros / valorInicial.recordsPorPagina)
                );

                // Guarda resultados
                setPeliculas(respuesta.data);
            })
    }

    // Construye la URL con los filtros aplicados
    function modificarURL(valores: filtroPeliculasForm) {

        const queryStrings: string[] = [];

        if (valores.titulo) {
            queryStrings.push(`titulo=${valores.titulo}`);
        }

        if (valores.generoId !== 0) {
            queryStrings.push(`generoId=${valores.generoId}`);
        }

        if (valores.proximosEstrenos) {
            queryStrings.push(`proximosEstrenos=${valores.proximosEstrenos}`);
        }

        if (valores.enCines) {
            queryStrings.push(`enCines=${valores.enCines}`);
        }

        // Siempre incluye la página
        queryStrings.push(`pagina=${valores.pagina}`);

        // Navega a la nueva URL
        navigate(`/peliculas/filtrar?${queryStrings.join('&')}`)
    }

    return (
        <>
            <h3>Filtrar Películas</h3>

            <Formik 
                initialValues={valorInicial}
                onSubmit={valores => {
                    valores.pagina = 1; // Reinicia paginación
                    buscarPeliculas(valores)
                }}
            >
                {(formikProps) => (
                    <>
                        <form onSubmit={formikProps.handleSubmit}>

                            {/* Filtros */}
                            <div className="form-inline">

                                {/* Input título */}
                                <div className="form-group mb-2">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Título de la película"
                                        {...formikProps.getFieldProps('titulo')}
                                    />
                                </div>

                                {/* Select de géneros */}
                                <div className="form-group mx-sm-3 mb-2">
                                    <select className="form-control"
                                        {...formikProps.getFieldProps('generoId')}
                                    >
                                        <option value="0">--Seleccione un género--</option>

                                        {generos.map(genero =>
                                            <option key={genero.id}
                                                value={genero.id}>
                                                {genero.nombre}
                                            </option>
                                        )}
                                    </select>
                                </div>

                                {/* Checkbox próximos estrenos */}
                                <div className="form-group mx-sm-3 mb-2">
                                    <Field 
                                        type="checkbox"
                                        name="proximosEstrenos"
                                    />
                                    <label>Próximos Estrenos</label>
                                </div>

                                {/* Checkbox en cines */}
                                <div className="form-group mx-sm-3 mb-2">
                                    <Field 
                                        type="checkbox"
                                        name="enCines"
                                    />
                                    <label>En Cines</label>
                                </div>

                                {/* Botón filtrar */}
                                <Button
                                    className="btn btn-primary mb-2 mx-sm-3"
                                    onClick={() => formikProps.submitForm()}
                                >
                                    Filtrar
                                </Button>

                                {/* Botón limpiar */}
                                <Button
                                    className="btn btn-danger mb-2"
                                    onClick={() => {
                                        formikProps.setValues(valorInicial);
                                        buscarPeliculas(valorInicial)
                                    }}
                                >
                                    Limpiar
                                </Button>
                            </div>
                        </form>

                        {/* Listado de resultados */}
                        <ListadoPeliculas peliculas={peliculas} />

                        {/* Paginación */}
                        <Paginacion 
                            cantidadTotalDePaginas={totalDePaginas}
                            paginaActual={formikProps.values.pagina} 
                            onChange={nuevaPagina => {
                                formikProps.values.pagina = nuevaPagina;
                                buscarPeliculas(formikProps.values);
                            }} 
                        />
                    </>
                )}
            </Formik>
        </>
    )
}

// Modelo del formulario
interface filtroPeliculasForm {
    titulo: string;
    generoId: number;
    proximosEstrenos: boolean;
    enCines: boolean;
    pagina: number;
    recordsPorPagina: number;
}