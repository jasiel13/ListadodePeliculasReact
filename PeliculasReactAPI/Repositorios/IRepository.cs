using PeliculasReactAPI.Entidades;

namespace PeliculasReactAPI.Repositorios
{
    public interface IRepository
    {
        List<Genero> ObtenerTodosLosGeneros();
        Task<Genero> ObtenerPorId(int  id);
    }
}
