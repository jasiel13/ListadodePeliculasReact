import { Form, Formik, FormikHelpers } from "formik";
import { actorCreacionDTO } from "./actores.model";
import FormGroupText from './../utils/FormGroupText'
import Button from './../utils/Button'
import { Link } from "react-router-dom";
import * as Yup from 'yup'
import FormGroupFecha from "../utils/FormGroupFecha";
import FormGroupImagen from "../utils/FormGroupImagen";
import FormGroupMarkdown from "../utils/FormGroupMarkdown";


export default function FormularioActores(props: formularioActoresProps) {
    
    return (
        <Formik
            initialValues={props.modelo}
            onSubmit={props.onSubmit}  
            validationSchema={Yup.object({
                nombre: Yup.string().required('Este campo es requerido').primeraLetraMayuscula(),
                fechaNacimiento: Yup.date().nullable().required('Este campo es requerido'),
                biografia: Yup.string().required('Este campo es requerido') // Agregar validación
            })}
            >
            {(formikProps) => (
                <form onSubmit={formikProps.handleSubmit}>
                    <FormGroupText campo="nombre" label="Nombre" />
                    <FormGroupFecha label="Fecha de Nacimiento" campo="fechaNacimiento"></FormGroupFecha>
                    <FormGroupImagen label="foto" campo="foto" imagenURL={props.modelo.fotoURL}></FormGroupImagen>
                    <FormGroupMarkdown label="Biografía" campo="biografia"></FormGroupMarkdown>


                    <Button disabled={formikProps.isSubmitting} type="submit">
                        Guardar
                    </Button>
                    <Link className="btn btn-sm btn-secondary" to="/actores">Cancelar</Link>
                </form>
            )}
        </Formik>
    )
}

interface formularioActoresProps {
    modelo: actorCreacionDTO;
    onSubmit(valores: actorCreacionDTO, acciones: FormikHelpers<actorCreacionDTO>): void;
}