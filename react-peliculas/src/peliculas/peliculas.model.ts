import { actorPeliculaDTO } from '../actores/actores.model'; 
import { cineDTO } from '../cines/cines.model'; 
import { generoDTO } from '../generos/generos.model';

// Interfaz para representar una película (respuesta del backend)
export interface pelicula{
    id: number;           // Identificador único de la película
    titulo: string;       // Título de la película
    poster: string;       // URL o ruta de la imagen del póster
}

// Interfaz para crear/editar una película
export interface peliculaCreacionDTO {
    titulo: string;                           // Título de la película (obligatorio)
    enCines: boolean;                         // Indica si está actualmente en cartelera
    trailer: string;                          // URL del trailer (ej: YouTube embed)
    fechaLanzamiento?: Date;                  // Fecha de estreno (opcional)
    poster?: File;                            // Archivo de imagen para subir (opcional)
    posterURL?: string;                       // URL de imagen existente (para edición, opcional)
    generosIds?: number[];                    // Array de IDs de géneros seleccionados (opcional)
    cinesIds?: number[];                      // Array de IDs de cines seleccionados (opcional)
    actores?: actorPeliculaDTO[];             // Array de actores con sus personajes (opcional)
    resumen?: string;
}

// En tu archivo peliculas.model.ts
export interface landingPageDTO {
    enCines?: peliculaDTO[];
    proximosEstrenos?: peliculaDTO[];
}

export interface peliculaDTO{
    id: number;
    titulo: string;
    poster: string;
    enCines: boolean;
    trailer: string;
    resumen?: string;
    fechaLanzamiento: Date;
    cines: cineDTO[];
    generos: generoDTO[];
    actores: actorPeliculaDTO[];
    votoUsuario?: number;
    promedioVoto?: number;
}

export interface peliculasPostGetDTO{
    generos: generoDTO[];
    cines: cineDTO[]
}

export interface peliculasPutGetDTO {
    pelicula: peliculaDTO;
    generosSeleccionados: generoDTO[];
    generosNoSeleccionados: generoDTO[];
    cinesSeleccionados: cineDTO[];
    cinesNoSeleccionados: cineDTO[];
    actores: actorPeliculaDTO[];
}