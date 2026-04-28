using Microsoft.AspNetCore.Mvc.ModelBinding;
using Newtonsoft.Json;

namespace PeliculasReactAPI.Utilidades
{   
    public class TypeBinder<T> : IModelBinder
    {        
        public Task BindModelAsync(ModelBindingContext bindingContext)
        {
            // Obtiene el nombre de la propiedad/modelo que se está enlazando
            // Ejemplo: "generosIds", "peliculaFiltros"
            var nombrePropiedad = bindingContext.ModelName;

            // Intenta obtener el valor desde el ValueProvider (query string, formulario, etc.)
            var valor = bindingContext.ValueProvider.GetValue(nombrePropiedad);

            // Si no hay valor, simplemente retorna (no hay nada que enlazar)
            if (valor == ValueProviderResult.None)
            {
                return Task.CompletedTask;
            }

            try
            {
                // Intenta deserializar el string JSON a un objeto del tipo T
                // Ejemplo: "[1,2,3]" -> List<int>
                // Ejemplo: "{\"Titulo\":\"Inception\",\"Anio\":2010}" -> PeliculaFiltroDTO
                var valorDeserializado = JsonConvert.DeserializeObject<T>(valor.FirstValue);

                // Establece el resultado exitoso del enlace con el objeto deserializado
                bindingContext.Result = ModelBindingResult.Success(valorDeserializado);
            }
            catch
            {
                // Si la deserialización falla, agrega un error al ModelState
                bindingContext.ModelState.TryAddModelError(nombrePropiedad,
                    "El valor dado no es del tipo adecuado");
            }

            return Task.CompletedTask;
        }
    }
}
