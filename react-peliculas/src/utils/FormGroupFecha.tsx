import { useFormikContext } from "formik"; 
import MostrarErrorCampo from './../utils/MostrarErrorCampo' 

// Componente para manejar campos de fecha con Formik
export default function FormGroupFecha(props: formGroupFechaProps) {

    // Extrae valores, funciones de validación, campos tocados y errores del contexto de Formik
    const { values, validateForm, touched, errors } = useFormikContext<any>();
    
    return (
        <div className="form-group">
          
            <label htmlFor={props.campo}>{props.label}</label>
            
            <input type="date" className="form-control"
                id={props.campo}
                name={props.campo}
                
                // Convierte la fecha (objeto Date) a string YYYY-MM-DD para el input date
                defaultValue={values[props.campo]?.toLocaleDateString('en-CA')}

                onChange={e => {
                    // Crea un objeto Date a partir del string del input (YYYY-MM-DD)
                    const fecha = new Date(e.currentTarget.value + 'T00:00:00');
                    // Actualiza el valor en el estado de Formik
                    values[props.campo] = fecha;
                    // Ejecuta validación manual para mostrar/ocultar errores inmediatamente
                    validateForm();
                }}
            />
            
            {/* Muestra error si el campo fue tocado y tiene error de validación */}
            {touched[props.campo] && errors[props.campo] ? 
            <MostrarErrorCampo mensaje={errors[props.campo]?.toString()!} />: null }
        </div>
    )
}

// Interfaz que define las propiedades requeridas
interface formGroupFechaProps {
    campo: string;  // Nombre del campo en el estado de Formik
    label: string;  // Texto a mostrar en el label
}