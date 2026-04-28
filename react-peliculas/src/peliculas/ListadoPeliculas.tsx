import { peliculaDTO } from './peliculas.model'
import PeliculaIndividual from './PeliculaIndividual'
import css from './ListadoPeliculas.module.css'
import ListadoGenerico from './../utils/ListadoGenerico'
import { useState, useEffect } from 'react'

export default function ListadoPeliculas(props: listadoPeliculasProps) {
    const [peliculas, setPeliculas] = useState(props.peliculas || []);

    // Sincronizar cuando las props cambien
    useEffect(() => {
        if (props.peliculas) {
            setPeliculas(props.peliculas);
        }
    }, [props.peliculas]);

    // Función para manejar el borrado
    const handleDelete = (id: number) => {
        const peliculasActualizadas = peliculas.filter(p => p.id !== id);
        setPeliculas(peliculasActualizadas);
        
        // Opcional: Notificar al componente padre si es necesario
        props.onPeliculaBorrada?.(id);
    }

    return (
        <ListadoGenerico listado={peliculas}>
            <div className={css.div}>
                {peliculas?.map(pelicula =>
                    <PeliculaIndividual 
                        pelicula={pelicula}
                        key={pelicula.id}
                        onDelete={handleDelete} // Pasar la función
                    />)}
            </div>
        </ListadoGenerico>
    )
}
interface listadoPeliculasProps {
    peliculas?: peliculaDTO[];
    onPeliculaBorrada?: (id: number) => void; // Opcional para notificar al padre superior
}