import { obtenerToken } from "../auth/manejadorJWT";
import axios from "axios";

// Configura un interceptor global para axios
export function configurarInterceptor(){

    // Intercepta todas las peticiones antes de enviarlas
    axios.interceptors.request.use(

        function (config){
            // Obtiene el token (JWT)
            const token = obtenerToken();

            // Si existe token, lo agrega al header Authorization
            if (token){
                config.headers.Authorization = `bearer ${token}`;
            }

            // Devuelve la configuración modificada
            return config;
        },

        function (error){
            // Maneja errores antes de enviar la petición
            return Promise.reject(error);
        }
    )
}