using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.AspNetCore.Mvc.Infrastructure;

namespace PeliculasReactAPI.Filtros
{    
    public class ParsearBadRequests : IActionFilter
    {       
        public void OnActionExecuted(ActionExecutedContext context)
        {
            // Intenta convertir el resultado de la acción a un resultado con código de estado HTTP
            var casteoResult = context.Result as IStatusCodeActionResult;
            if (casteoResult == null)
            {
                return; // Si no tiene código de estado, no hacemos nada
            }

            // Obtiene el código de estado HTTP de la respuesta
            var codigoEstatus = casteoResult.StatusCode;

            // Solo procesamos las respuestas que son Bad Request (HTTP 400)
            if (codigoEstatus == 400)
            {
                // Lista que almacenará los mensajes de error personalizados
                var respuesta = new List<string>();
                var resultadoActual = context.Result as BadRequestObjectResult;

                // CASO 1: El resultado es un string simple (mensaje de error directo)
                if (resultadoActual.Value is string)
                {
                    respuesta.Add(resultadoActual.Value.ToString());
                }
                // CASO 2: El resultado es una lista de errores de Identity (registro de usuarios)
                else if (resultadoActual.Value is IEnumerable<IdentityError> errores)
                {
                    // Extrae solo la descripción de cada error de Identity
                    foreach (var error in errores)
                    {
                        respuesta.Add(error.Description);
                    }
                }
                // CASO 3: El resultado es un error de validación del modelo (ModelState)
                else
                {
                    // Itera sobre todos los campos que tienen errores de validación
                    foreach (var llave in context.ModelState.Keys)
                    {
                        // Itera sobre cada error del campo actual
                        foreach (var error in context.ModelState[llave].Errors)
                        {
                            // Formato: "nombreDelCampo: mensaje de error"
                            respuesta.Add($"{llave}: {error.ErrorMessage}");
                        }
                    }
                }

                // Reemplaza la respuesta original con nuestra respuesta personalizada
                // El resultado sigue siendo BadRequest (400) pero con un formato más limpio
                context.Result = new BadRequestObjectResult(respuesta);
            }
        }
        
        public void OnActionExecuting(ActionExecutingContext context)
        {
            // No se requiere lógica antes de la ejecución de la acción
            // Este método se puede dejar vacío o extender en el futuro si es necesario
        }
    }
}
