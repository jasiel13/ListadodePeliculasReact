using PeliculasReactAPI.Entidades;

namespace PeliculasReactAPI.Repositorios
{
    public class RepositoryService : IRepository
    {
        private List<Genero> _generos;
        public RepositoryService()
        {
            _generos = new List<Genero>
            {
                 new Genero() { Id = 1, Nombre = "Comedia" },
                 new Genero() { Id = 2, Nombre = "Acción" }
            };           
        }
        public List<Genero> ObtenerTodosLosGeneros()
        {
            return _generos;
        }
        public async Task<Genero> ObtenerPorId(int id)
        {
            await Task.Delay(TimeSpan.FromSeconds(3));

            return _generos.FirstOrDefault(x => x.Id == id);
        }
    }
}
