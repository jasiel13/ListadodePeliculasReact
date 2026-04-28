using Microsoft.AspNetCore.Mvc;

namespace PeliculasReactAPI.ApiBehavior
{    
    public static class BehaviorBadRequests
    {        
        public static void Parsear(ApiBehaviorOptions options)
        {
            // Personaliza el factory que genera respuestas cuando el estado del modelo es inválido
            // Esto sobrescribe el comportamiento predeterminado de ASP.NET Core
            options.InvalidModelStateResponseFactory = actionContext =>
            {
                // Crea una lista para almacenar los mensajes de error personalizados
                var respuesta = new List<string>();

                // Itera sobre todas las llaves (propiedades/parámetros) del modelo
                // Cada llave representa un campo del modelo que tiene errores
                foreach (var llave in actionContext.ModelState.Keys)
                {
                    // Para cada error encontrado en esa llave/campo
                    foreach (var error in actionContext.ModelState[llave].Errors)
                    {
                        // Agrega un mensaje formateado que incluye:
                        // - El nombre del campo que causó el error (llave)
                        // - El mensaje de error específico (error.ErrorMessage)
                        respuesta.Add($"{llave}: {error.ErrorMessage}");
                    }
                }

                // Retorna un objeto BadRequest (HTTP 400) con la lista de errores personalizada
                // Esto será más legible que la respuesta predeterminada de ASP.NET Core
                return new BadRequestObjectResult(respuesta);
            };
        }
    }
}
