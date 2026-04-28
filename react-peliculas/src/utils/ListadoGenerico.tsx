import { ReactElement } from "react";
import Cargando from "./Cargando"; 

// Componente genérico para manejar estados comunes de listados (cargando, vacío, con datos)
export default function ListadoGenerico(props: listadoGenericoProps){
    
    // Caso 1: No hay listado (estado de carga inicial)
    if (!props.listado)
    {
        // Si se proporcionó una UI personalizada para carga, la usa
        if (props.cargandoUI)
        {
            return props.cargandoUI;
        }
        
        // Sino, usa el componente Cargando por defecto
        return <Cargando />
    } 
    // Caso 2: El listado existe pero está vacío
    else if (props.listado.length === 0)
    {
        // Si se proporcionó una UI personalizada para listado vacío, la usa
        if (props.listadoVacioUI)
        {
            return props.listadoVacioUI;
        }
        
        // Sino, muestra un mensaje genérico
        return <>No hay elementos para mostrar</>
    } 
    // Caso 3: El listado existe y tiene elementos
    else
    {
        // Renderiza los hijos (normalmente el componente que muestra la lista con datos)
        return props.children;
    }
}

// Interfaz que define las propiedades del componente genérico
interface listadoGenericoProps{
    listado: any;                    // El array de datos a evaluar (puede ser null, undefined o array)
    children: ReactElement;          // UI a mostrar cuando HAY datos (listado con elementos)
    cargandoUI?: ReactElement;       // UI personalizada para estado de carga (opcional)
    listadoVacioUI?: ReactElement;   // UI personalizada para listado vacío (opcional)
}