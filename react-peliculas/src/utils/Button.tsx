import React, { CSSProperties, ReactElement } from "react"

// Componente Button reutilizable
export default function Button(props: buttonProps){
    return (
        <button 
            type={props.type}              // Define el tipo de botón (button/submit)
            onClick={props.onClick} 
            style={props.style}       // Manejador del evento click (opcional)
            disabled={props.disabled}      // Controla si el botón está deshabilitado
            className={`btn btn-sm btn-primary ${props.className || ''}`}> 

            {props.children}      
                    
        </button>
    )
}

// Interfaz que define las propiedades que acepta el componente
interface buttonProps{
    children: React.ReactNode,  // Contenido hijo (obligatorio)
    onClick?: () => void,       // Función opcional al hacer click
    type?: "button" | "submit", // Tipo de botón (opcional, por defecto "button")
    disabled?: boolean,         // Estado deshabilitado (opcional, por defecto false)
    className?: string,          // Clases CSS adicionales (opcional)
    style?: CSSProperties

}

// Valores por defecto para las props opcionales
Button.defaultProps = {
    type: "button",    // Por defecto es tipo "button" (no envía formulario)
    disabled: false    // Por defecto el botón está habilitado
}