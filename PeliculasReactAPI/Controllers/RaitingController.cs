using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PeliculasReactAPI.DTOs;
using PeliculasReactAPI.Entidades;
using System.Security.Claims;

namespace PeliculasReactAPI.Controllers
{
    // Controlador para gestionar las calificaciones (votos) de las películas
    // Ruta base: api/rating
    [Route("api/rating")]
    [ApiController]
    public class RatingsController : ControllerBase
    {
        private readonly UserManager<IdentityUser> userManager;  // Gestiona usuarios (para obtener ID por email)
        private readonly ApplicationDbContext context;           // Contexto de base de datos

        // Constructor: inyecta las dependencias necesarias
        public RatingsController(UserManager<IdentityUser> userManager,
            ApplicationDbContext context)
        {
            this.userManager = userManager;
            this.context = context;
        }

        // Endpoint para obtener el voto de un usuario específico para una película
        // Requiere autenticación JWT
        [HttpGet("{peliculaId}")]
        [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
        public async Task<ActionResult<int>> GetVotoUsuario(int peliculaId)
        {
            // Obtener el email del usuario desde el token JWT
            // Busca en múltiples formatos posibles de claim de email
            var emailClaim = HttpContext.User.Claims.FirstOrDefault(x =>
                x.Type == "email" ||                                    // Claim personalizado
                x.Type == "http://schemas.xmlsoahttp://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress" || // Formato SOAP
                x.Type == ClaimTypes.Email);                            // Claim estándar de .NET

            if (emailClaim == null)
            {
                return BadRequest("No se encontró el email del usuario");
            }

            var email = emailClaim.Value;
            var usuario = await userManager.FindByEmailAsync(email);  // Busca el usuario por email
            var usuarioId = usuario.Id;                               // Obtiene su ID

            // Buscar el voto del usuario para esta película específica
            var rating = await context.Ratings
                .FirstOrDefaultAsync(x => x.PeliculaId == peliculaId && x.UsuarioId == usuarioId);

            if (rating == null)
            {
                return Ok(0); // Retorna 0 si el usuario no ha votado esta película
            }

            return Ok(rating.Puntuacion);  // Retorna la puntuación (ej: 1-5 estrellas)
        }

        // Endpoint para obtener el promedio de votos de una película
        // Accesible públicamente (sin autenticación)
        [HttpGet("promedio/{peliculaId}")]
        public async Task<ActionResult<double>> GetPromedioVotos(int peliculaId)
        {
            // Calcula el promedio de todas las calificaciones de la película
            // El operador ?? 0 maneja el caso cuando no hay votos (retorna 0)
            var promedio = await context.Ratings
                .Where(x => x.PeliculaId == peliculaId)
                .AverageAsync(x => (double?)x.Puntuacion) ?? 0;

            // Cuenta el número total de votos que tiene la película
            var totalVotos = await context.Ratings
                .CountAsync(x => x.PeliculaId == peliculaId);

            // Retorna un objeto con el promedio y el total de votos
            return Ok(new { promedio, totalVotos });
        }

        // Endpoint para crear o actualizar la calificación de un usuario para una película
        // Requiere autenticación JWT
        [HttpPost]
        [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
        public async Task<ActionResult> Post([FromBody] RatingDTO ratingDTO)
        {
            // Obtener el email del usuario desde el token JWT
            // Busca en múltiples formatos posibles de claim de email
            var emailClaim = HttpContext.User.Claims.FirstOrDefault(x =>
                x.Type == "email" ||                                    // Claim personalizado
                x.Type == "http://schemas.xmlsoahttp://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress" || // Formato SOAP
                x.Type == ClaimTypes.Email);                            // Claim estándar de .NET

            if (emailClaim == null)
            {
                return BadRequest("No se encontró el email del usuario");
            }

            var email = emailClaim.Value;
            var usuario = await userManager.FindByEmailAsync(email);  // Busca el usuario por email
            var usuarioId = usuario.Id;                               // Obtiene su ID

            // Verificar si el usuario ya ha votado esta película
            var ratingActual = await context.Ratings
                .FirstOrDefaultAsync(x => x.PeliculaId == ratingDTO.PeliculaId
                && x.UsuarioId == usuarioId);

            if (ratingActual == null)
            {
                // Si no ha votado antes, crea un nuevo registro de calificación
                var rating = new Rating();
                rating.PeliculaId = ratingDTO.PeliculaId;
                rating.Puntuacion = ratingDTO.Puntuacion;
                rating.UsuarioId = usuarioId;
                context.Add(rating);  // Agrega el nuevo voto a la base de datos
            }
            else
            {
                // Si ya había votado, actualiza su puntuación anterior
                ratingActual.Puntuacion = ratingDTO.Puntuacion;
            }

            await context.SaveChangesAsync();  // Guarda los cambios en la base de datos
            return NoContent();  // Retorna 204 (éxito sin contenido)
        }
    }
}
