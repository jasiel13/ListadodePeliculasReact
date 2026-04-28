import axios, { AxiosResponse } from "axios";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Link, useParams } from "react-router-dom";
import Cargando from "../utils/Cargando";
import { coordenadaDTO } from "../utils/coordenadas.model";
import { urlPeliculas, urlRatings } from "../utils/endpoints";
import Mapa from "../utils/Mapa";
import { peliculaDTO } from "./peliculas.model";
import Swal from "sweetalert2";
import Rating from "../utils/Rating";

// Componente que muestra el detalle de una película
export default function DetallePelicula() {

    // Obtiene el id desde la URL
    const { id }: any = useParams();

    // Estado de la película
    const [pelicula, setPelicula] = useState<peliculaDTO>();

    // Voto del usuario actual
    const [votoUsuario, setVotoUsuario] = useState<number>(0);

    // Promedio de votos
    const [promedio, setPromedio] = useState<number>(0);

    // Total de votos
    const [totalVotos, setTotalVotos] = useState<number>(0);

    // Carga datos al iniciar o cuando cambia el id
    useEffect(() => {
        cargarPelicula();
        cargarPromedio();
        cargarVotoUsuario();
    }, [id])

    // Obtiene los datos de la película
    function cargarPelicula() {
        axios.get(`${urlPeliculas}/${id}`)
            .then((respuesta: AxiosResponse<peliculaDTO>) => {

                // Convierte fecha a objeto Date
                respuesta.data.fechaLanzamiento = new Date(respuesta.data.fechaLanzamiento);

                // Guarda la película
                setPelicula(respuesta.data);
            })
    }

    // Obtiene el promedio de votos
    async function cargarPromedio() {
        try {
            const respuesta = await axios.get(`${urlRatings}/promedio/${id}`);

            // Guarda promedio y total de votos
            setPromedio(respuesta.data.promedio);
            setTotalVotos(respuesta.data.totalVotos);

        } catch (error) {
            console.error("Error cargando promedio:", error);
        }
    }

    // Obtiene el voto del usuario logueado
    async function cargarVotoUsuario() {
        try {
            const token = localStorage.getItem('token');

            // Si no hay token, no hace nada
            if (!token) return;
            
            const respuesta = await axios.get(`${urlRatings}/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            setVotoUsuario(respuesta.data);

        } catch (error) {
            console.error("Error cargando voto del usuario:", error);
        }
    }

    // Convierte cines a coordenadas para el mapa
     function transformarCoordenadas(): coordenadaDTO[] {
        if (pelicula?.cines) {
            const coordenadas = pelicula.cines.map(cine => {
                return { lat: cine.latitud, lng: cine.longitud, nombre: cine.nombre } as coordenadaDTO;
            });
            return coordenadas;
        }
        return [];
    }

    // Convierte URL de YouTube a formato embed
    function generarURLYoutubeEmbebido(url: any): string {

        if (!url || typeof url !== 'string') return '';
        if (!url.includes('v=')) return '';
        
        var video_id = url.split('v=')[1];
        if (!video_id) return '';
        
        var posicionAmpersand = video_id.indexOf('&');

        // Limpia parámetros extras
        if (posicionAmpersand !== -1) {
            video_id = video_id.substring(0, posicionAmpersand);
        }

        return `https://www.youtube.com/embed/${video_id}`
    }

    // Maneja el voto del usuario
    async function onVote(voto: number) {
        try {
            const token = localStorage.getItem('token');

            // Valida autenticación
            if (!token) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Debes iniciar sesión para votar'
                });
                return;
            }

            // Envía voto al backend
            await axios.post(urlRatings, { 
                puntuacion: voto, 
                peliculaId: id 
            }, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            
            // Actualiza estado local
            setVotoUsuario(voto);

            // Recarga promedio actualizado
            await cargarPromedio();
            
            // Muestra mensaje de éxito
            Swal.fire({ 
                icon: 'success', 
                title: '¡Voto registrado!',
                text: `Has votado ${voto} estrella${voto > 1 ? 's' : ''}`,
                timer: 1500,
                showConfirmButton: false
            });

        } catch (error) {
            Swal.fire({ 
                icon: 'error', 
                title: 'Error', 
                text: 'No se pudo registrar tu voto' 
            });
        }
    }

    return (
        pelicula ?
            <div style={{ display: 'flex' }}>
                <div>

                    {/* Título + año */}
                    <h2>
                        {pelicula.titulo} ({pelicula.fechaLanzamiento.getFullYear()})
                    </h2>
                    
                    {/* Géneros */}
                    {pelicula.generos?.map(genero =>
                        <Link key={genero.id}
                            style={{ marginRight: '5px' }}
                            className="btn btn-primary btn-sm rounded-pill"
                            to={`/peliculas/filtrar?generoId=${genero.id}`}
                        >
                            {genero.nombre}
                        </Link>
                    )}

                    | {pelicula.fechaLanzamiento.toDateString()}
                    
                    {/* Promedio + rating */}
                    <div style={{ marginTop: '10px' }}>
                        <span>Voto promedio:</span> 
                        <span style={{ fontSize: '1.1rem', marginLeft: '5px', color: '#f5c518' }}>
                            {promedio > 0 ? promedio.toFixed(1) : '0.0'}
                        </span>
                        / 5

                        {/* Componente de estrellas */}
                        <Rating 
                            maximoValor={5}
                            valorSeleccionado={votoUsuario}
                            peliculaId={parseInt(id)}  
                            onChange={onVote}
                        />
                    </div>                   
                   
                    {/* Poster + Trailer */}
                    <div style={{ display: 'flex', marginTop: '1rem' }}>
                        <span style={{ marginRight: '1rem' }}>
                            <img 
                                src={pelicula.poster}
                                style={{ width: '225px', height: '315px' }}
                                alt="poster"
                            />
                        </span>

                        {/* Trailer embebido */}
                        {pelicula.trailer ? (() => {
                            const embedUrl = generarURLYoutubeEmbebido(pelicula.trailer);
                            return embedUrl ? (
                                <iframe
                                    title="youtube-trailer"
                                    width="560"
                                    height="315"
                                    src={embedUrl}
                                    frameBorder={0}
                                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            ) : null;
                        })() : null}
                    </div>

                    {/* Resumen en markdown */}
                    {pelicula.resumen &&
                        <div style={{ marginTop: '1rem' }}>
                            <h3>Resumen</h3>
                            <ReactMarkdown>{pelicula.resumen}</ReactMarkdown>
                        </div>
                    }

                    {/* Actores */}
                    {pelicula.actores?.length > 0 &&
                        <div style={{ marginTop: '1rem' }}>
                            <h3>Actores</h3>

                            {pelicula.actores.map(actor =>
                                <div key={actor.id}>
                                    <img src={actor.foto} style={{ width: '50px' }} />
                                    <span style={{ marginLeft: '1rem' }}>
                                        {actor.nombre}
                                    </span>
                                    <span> - {actor.personaje}</span>
                                </div>
                            )}
                        </div>
                    }

                    {/* Mapa de cines */}
                    {pelicula.cines?.length > 0 &&
                        <div>
                            <h2>Mostrándose en cines</h2>
                            <Mapa 
                                soloLectura={true} 
                                coordenadas={transformarCoordenadas()} 
                            />
                        </div>
                    }

                </div>
            </div> 
            : <Cargando /> // Loading mientras carga
    )
}