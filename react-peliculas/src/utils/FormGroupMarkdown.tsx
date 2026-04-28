import { Field, useFormikContext } from "formik"; 
import ReactMarkdown from "react-markdown"; 
import "../utils/FormGroupMarkdown.css"; 

// Componente para editar contenido Markdown con vista previa en tiempo real
export default function FormGroupMarkdown(props: formGroupMarkdownProps){
    // Obtiene los valores actuales del formulario Formik
    const {values} = useFormikContext<any>();
    
    return (
        
        <div className="form-group form-markdown">
            
            {/* Columna del editor (izquierda) */}
            <div>
                <label>{props.label}</label> 
                <div>
                    {/* 
                        Field de Formik conectado al estado del formulario
                        - name: nombre del campo en Formik
                        - as="textarea": renderiza un textarea en lugar de un input
                        - className: clase para estilos del textarea
                    */}
                    <Field name={props.campo} as="textarea" className="form-textarea" />
                </div>
            </div>
            
            {/* Columna de la vista previa (derecha) */}
            <div>
                <label>{props.label} (preview):</label>
                <div className="markdown-container">
                    {/* 
                        ReactMarkdown convierte el texto Markdown a HTML renderizado
                        values[props.campo] obtiene el texto actual del formulario
                    */}
                    <ReactMarkdown>{values[props.campo]}</ReactMarkdown>
                </div>
            </div>
        </div>
    )
}

// Interfaz que define las propiedades del componente
interface formGroupMarkdownProps{
    campo: string;  // Nombre del campo en el estado de Formik (donde se guarda el texto Markdown)
    label: string;  // Texto que se muestra en los labels (tanto del editor como del preview)
}