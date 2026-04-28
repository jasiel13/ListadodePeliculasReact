import { Field } from "formik"; 

// Componente que agrupa un checkbox con su label para usar con Formik
export default function FormGroupCheckbox(props: formGroupCheckbox){
    return (
        <div className="form-group form-check"> 
            <Field 
                className="form-check-input"  
                id={props.campo}              // ID vinculado al label (accesibilidad)
                name={props.campo}            // Nombre del campo en Formik (se conecta al estado del formulario)
                type="checkbox"               
            />
            <label htmlFor={props.campo}>{props.label}</label> {/* Label asociado al checkbox por el ID */}
        </div>
    )
}

// Interfaz que define las propiedades requeridas del componente
interface formGroupCheckbox {
    label: string;  // Texto que se mostrará junto al checkbox
    campo: string;  // Nombre del campo en Formik (también se usa como ID)
}