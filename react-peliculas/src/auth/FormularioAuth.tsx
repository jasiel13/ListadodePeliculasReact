import { Form, Formik, FormikHelpers } from "formik";
import { credencialesUsuario } from "./auth.model";
import * as Yup from 'yup';
import FormGroupText from "../utils/FormGroupText";
import Button from "../utils/Button";
import { Link } from "react-router-dom";

export default function FormularioAuth(props: formularioAuthProps){
    return (
        <Formik initialValues={props.modelo}
        onSubmit={props.onSubmit} 
         validationSchema={Yup.object({
             email: Yup.string().required('Este campo es requerido')
                .email('Debe colocar un email válido'),
            password: Yup.string().required('Este campo es requerido')
         })}
        >
           {formikProps => (
               <form onSubmit={formikProps.handleSubmit}>
                   <FormGroupText label="Email" campo="email" />
                   <FormGroupText label="Password" campo="password" type="password" />
                    <br></br>
                    <Button disabled={formikProps.isSubmitting} type="submit">Enviar</Button>
                    <Link className="btn btn-sm btn-secondary" to="/">Cancelar</Link>

               </form>
           )} 
        </Formik>
    )
}

interface formularioAuthProps{
    modelo: credencialesUsuario;
    onSubmit(valoreS: credencialesUsuario, acciones: FormikHelpers<credencialesUsuario>): void;
}