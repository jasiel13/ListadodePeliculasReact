import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import AutenticacionContext from "../auth/AutenticacionContext";
import { useContext, useEffect, useState } from "react"
import Swal from "sweetalert2";
import '../utils/Raiting.css';

// Componente de calificación con estrellas
export default function Rating(props: ratingProps) {

    // Obtiene info del usuario (claims del JWT)
    const { claims } = useContext(AutenticacionContext);

    // Arreglo para renderizar estrellas
    const [maximoValorArr, setMaximoValorArr] = useState<number[]>([]);

    // Valor actual seleccionado
    const [valorSeleccionado, setValorSeleccionado] = useState(0);

    useEffect(() => {

        // Crea arreglo según número de estrellas (ej: 5)
        setMaximoValorArr(Array(props.maximoValor).fill(0));
        
        // Carga voto guardado en localStorage
        const votoGuardado = localStorage.getItem(`voto_${props.peliculaId}`);

        if (votoGuardado) {
            // Si existe, lo usa
            setValorSeleccionado(parseInt(votoGuardado));
        } else {
            // Si no, usa valor inicial
            setValorSeleccionado(props.valorSeleccionado);
        }

    }, [props.maximoValor, props.peliculaId])

    // Al pasar el mouse (hover)
    function manejarMouseOver(voto: number){
        setValorSeleccionado(voto);
    }

    // Al salir del componente
    function manejarMouseLeave(){

        // Recupera voto guardado
        const votoGuardado = localStorage.getItem(`voto_${props.peliculaId}`);

        if (votoGuardado) {
            setValorSeleccionado(parseInt(votoGuardado));
        } else {
            setValorSeleccionado(0);
        }
    }

    // Al hacer click en una estrella
    async function manejarClick(voto: number){

        // Valida si el usuario está autenticado
        if (claims.length === 0){
            Swal.fire({
                title: "Error",
                text:'Debes loguearte para votar',
                icon: 'error'
            });
            return;
        }

        // Guarda voto en localStorage
        localStorage.setItem(`voto_${props.peliculaId}`, voto.toString());
        
        // Actualiza estado
        setValorSeleccionado(voto);

        // Notifica al componente padre
        props.onChange(voto);
    }

    return (
        // Detecta cuando el mouse sale del componente
        <div onMouseLeave={manejarMouseLeave}>

            {/* Renderiza estrellas */}
            {maximoValorArr.map((valor, indice) => (
                <FontAwesomeIcon
                    icon="star" 
                    key={indice}

                    // Hover cambia visualmente el rating
                    onMouseOver={() => manejarMouseOver(indice + 1)}

                    // Click guarda el voto
                    onClick={() => manejarClick(indice + 1)}

                    // Aplica estilos si está seleccionada
                    className={`fa-lg pointer ${valorSeleccionado >= indice + 1 ? 'checked': null}`}
                />
            ))}
        </div>
    )
}

// Props del componente
interface ratingProps {
    maximoValor: number; // Número máximo de estrellas
    valorSeleccionado: number; // Valor inicial
    peliculaId: number;  // ID para identificar voto en localStorage
    onChange(voto: number): void; // Callback al votar
}