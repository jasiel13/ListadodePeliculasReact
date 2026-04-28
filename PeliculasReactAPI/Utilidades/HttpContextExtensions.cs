using Microsoft.EntityFrameworkCore;

namespace PeliculasReactAPI.Utilidades
{  
    public static class HttpContextExtensions
    {
        public async static Task InsertarParametrosPaginacionEnCabecera<T>(this HttpContext httpContext,
            IQueryable<T> queryable)
        {
            // Validación: El HttpContext no puede ser nulo
            if (httpContext == null)
            {
                throw new ArgumentNullException(nameof(httpContext));
            }

            // Cuenta el número total de registros en el queryable (sin aplicar paginación aún)
            // CountAsync ejecuta la consulta en la base de datos y obtiene el total
            double cantidad = await queryable.CountAsync();

            // Agrega una cabecera personalizada a la respuesta HTTP con el total de registros
            // El cliente puede leer esta cabecera para saber cuántos registros hay en total
            httpContext.Response.Headers.Add("cantidadTotalRegistros", cantidad.ToString());
        }
    }
}
