import { useFormikContext } from 'formik';
import {coordenadaDTO} from './coordenadas.model' 
import Mapa from './Mapa' 

// Componente que integra un mapa con un formulario Formik
export default function MapaFormulario(props: mapaFormularioProps){

    // Obtiene los valores del formulario Formik para poder actualizarlos
    const {values} = useFormikContext<any>();

    // Función que actualiza los campos de latitud y longitud en el formulario
    function actualizarCampos(coordenadas: coordenadaDTO){
        // Actualiza el campo de latitud en el estado de Formik
        values[props.campoLat] = coordenadas.lat;
        // Actualiza el campo de longitud en el estado de Formik
        values[props.campoLng] = coordenadas.lng;
    }

    return (
        // Renderiza el componente Mapa pasándole las coordenadas y el manejador de click
        <Mapa 
            coordenadas={props.coordenadas}           // Coordenadas a mostrar en el mapa (marcadores)
            manejarClickMapa={actualizarCampos}       // Función que se ejecuta al hacer click en el mapa
        />
    )
}

// Interfaz que define las propiedades del componente
interface mapaFormularioProps{
    coordenadas: coordenadaDTO[];  // Array de coordenadas para mostrar marcadores en el mapa
    campoLat: string;              // Nombre del campo en Formik donde guardar la latitud
    campoLng: string;              // Nombre del campo en Formik donde guardar la longitud
}

// Valor por defecto: array vacío de coordenadas (sin marcadores iniciales)
MapaFormulario.defaultProps = {
    coordenadas: []
}