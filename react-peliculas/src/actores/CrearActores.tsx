import axios from 'axios'
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { urlActores } from '../utils/endpoints'
import MostrarErrores from '../utils/MostrarErrores';
import { actorCreacionDTO } from './actores.model'
import FormularioActores from './FormularioActores'
import {convertirActorAFormData} from "../utils/formDataUtils"

export default function CrearActores() {

    const [errores, setErrores] = useState<string[]>([]);
    const navigate = useNavigate(); 

    async function crear(actor: actorCreacionDTO){
        try{
            const formData = convertirActorAFormData(actor);
            await axios({
                method: 'post',
                url: urlActores,
                data: formData,
                headers: {'Content-Type': 'multipart/form-data'}
            });       
            // await axios.post(urlActores,actor);     
            navigate('/actores'); 
        }
        catch(error: any){
    console.log('Error completo:', error);
    
    if (error.response) {
        // Esto es lo importante - la respuesta del servidor
        console.log('Status:', error.response.status);
        console.log('Data:', error.response.data);
        console.log('Headers:', error.response.headers);
        
        // Intenta mostrar el error al usuario
        if (typeof error.response.data === 'string') {
            setErrores([error.response.data]);
        } else if (error.response.data?.errors) {
            const erroresArray = Object.values(error.response.data.errors).flat() as string[];
            setErrores(erroresArray);
        } else if (error.response.data?.title) {
            setErrores([error.response.data.title]);
        } else {
            setErrores([JSON.stringify(error.response.data)]);
        }
    } else {
        setErrores(['Error de conexión con el servidor']);
    }
}
    }

    return (
        <>
            <h3>Crear Actores</h3>
            <MostrarErrores errores={errores} />
            <FormularioActores
                modelo={{nombre: '', fechaNacimiento: undefined}}
                onSubmit={async valores => await crear(valores)}
            />
        </>

    )
}

export {}