import { Form, Formik, FormikHelpers } from "formik";
import { cineCreacionDTO } from "./cines.model";
import * as Yup from 'yup'
import { Link } from "react-router-dom";
import MapaFormulario from "../utils/MapaFormulario";
import { coordenadaDTO } from "../utils/coordenadas.model";
import FormGroupText from "../utils/FormGroupText";
import Button from "../utils/Button";

export default function FormularioCines(props: formularioCinesProps) {

  // Convierte las coordenadas del modelo al formato que espera el mapa
  function transformarCoordenada(): coordenadaDTO[] | undefined {
    // Si existen latitud y longitud en el modelo, las transforma a un array de coordenadas
    if (props.modelo.latitud && props.modelo.longitud){
        const respuesta: coordenadaDTO = {
            lat: props.modelo.latitud, 
            lng: props.modelo.longitud
        }
        return [respuesta];  // Retorna un array con una coordenada
    }
    
    // Si no hay coordenadas, retorna undefined (el mapa mostrará su centro por defecto)
    return undefined;
  }

  return (
    <Formik
      initialValues={props.modelo}  // Valores iniciales del formulario
      onSubmit={props.onSubmit}      // Función que se ejecuta al enviar
      validationSchema={Yup.object({
        nombre: Yup.string()
          .required('Este campo es requerido')
          .primeraLetraMayuscula()  // Validación personalizada: primera letra mayúscula
      })}
    >
      {(formikProps) => (
        <form onSubmit={formikProps.handleSubmit}>
          {/* Campo de texto para el nombre del cine */}
          <FormGroupText label="Nombre" campo="nombre" />
          <br></br>
          {/* Componente del mapa que permite seleccionar la ubicación */}
          <div style={{marginBottom: '1rem'}}>
            <MapaFormulario 
              campoLat="latitud"      // Nombre del campo donde guardar la latitud
              campoLng="longitud"     // Nombre del campo donde guardar la longitud
              coordenadas={transformarCoordenada()}  // Coordenadas iniciales (si existen)
            />
          </div>

          {/* Botones del formulario */}
          <Button disabled={formikProps.isSubmitting} type="submit">
            Guardar
          </Button>
          <Link className="btn btn-sm btn-secondary" to="/cines">
            Cancelar
          </Link>
        </form>
      )}
    </Formik>
  )
}

// Definición de las propiedades que acepta el componente
interface formularioCinesProps {
  modelo: cineCreacionDTO;  // Datos del cine (incluye nombre, latitud, longitud)
  onSubmit(valores: cineCreacionDTO, acciones: FormikHelpers<cineCreacionDTO>): void;  // Función al enviar
}