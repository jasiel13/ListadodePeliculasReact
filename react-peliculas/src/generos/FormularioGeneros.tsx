import { Formik, Form, FormikHelpers } from "formik";
import React from "react";
import { Link } from "react-router-dom";
import * as Yup from 'yup'
import FormGroupText from '../utils/FormGroupText'
import Button from '../utils/Button'
import { generoCreacionDTO } from "./generos.model";

export default function FormularioGeneros(props: formularioGenerosProps){
    return(
        <Formik initialValues={props.modelo}
            onSubmit={props.onSubmit}
            validationSchema={Yup.object({nombre: Yup.string().required('Este campo es requerido').primeraLetraMayuscula()
            })}>

            {(formikProps) => (
                <form onSubmit={formikProps.handleSubmit}>
                    <FormGroupText campo="nombre" label="Nombre" />

                    <br></br>

                    <Button disabled={formikProps.isSubmitting} 
                        type="submit">Guardar</Button>
                    <Link className="btn btn-sm btn-secondary" to="/generos">Cancelar</Link>
                </form>
            )}

        </Formik>
    )
}

interface formularioGenerosProps{
    modelo: generoCreacionDTO;
    onSubmit(valores: generoCreacionDTO, accion: FormikHelpers<generoCreacionDTO>): void;
}