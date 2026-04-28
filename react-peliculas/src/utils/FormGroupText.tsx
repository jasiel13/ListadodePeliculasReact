import { ErrorMessage, Field } from "formik"; 
import MostrarErrorCampo from "./MostrarErrorCampo"; 

// Componente reutilizable para campos de texto en formularios Formik
export default function FormGroupText(props: formGroupTextProps){
    // Genera un ID para el input: usa el ID proporcionado o el nombre del campo como fallback
    const inputId = props.id || props.campo;
    
    return (
        <div>
            {/* Muestra el label solo si se proporciona (opcional) */}
            {props.label ? <label htmlFor={inputId}>{props.label}</label> : null}
            
            {/* 
                Field de Formik conectado al estado del formulario
                - name: nombre del campo en Formik (obligatorio)
                - id: identificador para vincular con el label (accesibilidad)
                - className: clase de Bootstrap para estilos consistentes
                - placeholder: texto de ayuda dentro del input (opcional)
                - type: tipo de input (text, email, password, etc.) - por defecto "text"
            */}
            <Field 
                name={props.campo} 
                id={inputId}
                className="form-control" 
                placeholder={props.placeholder}
                type={props.type || "text"}
            />
            
            {/* 
                ErrorMessage muestra errores de validación de Formik automáticamente
                Renderiza el componente MostrarErrorCampo cuando hay error
                El mensaje de error se pasa como prop al componente
            */}
            <ErrorMessage name={props.campo}>
                 {mensaje => <MostrarErrorCampo mensaje={mensaje} />}
            </ErrorMessage> 
       </div>
    )
}   

// Interfaz que define las propiedades del componente
interface formGroupTextProps{
    campo: string;           // Nombre del campo en Formik (obligatorio)
    label?: string;          // Texto del label (opcional)
    placeholder?: string;    // Texto de placeholder (opcional)
    id?: string;             // ID personalizado para el input (opcional, usa campo si no se proporciona)
    type?: string;           // Tipo de input: text, email, password, number, etc. (opcional, por defecto "text")
}