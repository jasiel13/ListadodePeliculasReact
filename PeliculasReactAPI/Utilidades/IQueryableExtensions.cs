using PeliculasReactAPI.DTOs;

namespace PeliculasReactAPI.Utilidades
{    
    public static class IQueryableExtensions
    {        
        public static IQueryable<T> Paginar<T>(this IQueryable<T> queryable, PaginacionDTO paginacionDTO)
        {
            // Skip: Salta los registros de páginas anteriores
            // Take: Toma solo los registros de la página actual
            return queryable
                .Skip((paginacionDTO.Pagina - 1) * paginacionDTO.RecordsPorPagina)
                .Take(paginacionDTO.RecordsPorPagina);
        }
    }
}
