import { useFormikContext } from "formik";
import { ChangeEvent, useState } from "react" 

// Componente para manejar carga de imágenes en formularios Formik
export default function FormGroupImagen(props: formGroupImagen){

    // Estilos inline para el contenedor y la imagen
    const divStyle = {marginTop: '10px'}   // Espaciado superior de 10px
    const imgStyle = {width: '450px'}       // Ancho fijo de 450px para la vista previa

    // Estados locales del componente
    const [imagenBase64, setImagenBase64] = useState('');  // Almacena la imagen nueva en formato Base64
    const [imagenURL, setImagenURL] = useState(props.imagenURL) // Almacena la URL de imagen existente
    const {values} = useFormikContext<any>(); // Accede a los valores del formulario Formik

    // Maneja el cambio cuando el usuario selecciona un archivo
    const ManejarOnChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.currentTarget.files){
            const archivo = e.currentTarget.files[0];  // Obtiene el primer archivo seleccionado
            
            // Convierte el archivo a Base64 para vista previa
            aBase64(archivo)
                .then((representacionBase64: string) => setImagenBase64(representacionBase64))
                .catch(error => console.error(error))

            // Guarda el archivo original en el estado de Formik (para enviar al backend)
            values[props.campo] = archivo;
            setImagenURL('');  // Limpia la URL de la imagen anterior (ahora muestra la nueva)
        }
    }

    // Función auxiliar que convierte un archivo a Base64 usando Promise
    const aBase64 = (file: File) => {
        return new Promise<string>((resolve, reject) => {
            const reader = new FileReader();      // Crea un lector de archivos
            reader.readAsDataURL(file);           // Lee el archivo como Data URL (Base64)
            reader.onload = () => resolve(reader.result as string); // Éxito: devuelve el Base64
            reader.onerror = (error) => reject(error);              // Error: rechaza la promesa
        })
    }

    return (
        <div className="form-group">
            <label>{props.label}</label>  
            <div>               
                <input type="file" accept=".jpg,.jpeg,.png" onChange={ManejarOnChange} />
            </div>
            
            {/* Vista previa de la imagen NUEVA (convertida a Base64) */}
            {imagenBase64 ? 
            <div>
                <div style={divStyle}>
                    <img style={imgStyle} src={imagenBase64} alt="imagen seleccionada" />
                </div>
            </div> : null    
        }
        
        {/* Vista previa de la imagen EXISTENTE (URL de un servidor/base de datos) */}
        {imagenURL ? 
            <div>
                <div style={divStyle}>
                    <img style={imgStyle} src={imagenURL} alt="imagen seleccionada" />
                </div>
            </div> : null    
        }
        </div>
    )
}

// Interfaz que define las propiedades del componente
interface formGroupImagen{
    campo: string;      // Nombre del campo en Formik (donde se guarda el archivo)
    label: string;      // Texto del label
    imagenURL: string;  // URL de la imagen existente (para edición)
}

// Valor por defecto para imagenURL (cadena vacía si no hay imagen existente)
FormGroupImagen.defaultProps = {
    imagenURL: ''
}