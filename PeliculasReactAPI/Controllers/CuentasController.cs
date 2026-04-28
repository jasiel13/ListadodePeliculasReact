using AutoMapper;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using PeliculasReactAPI.DTOs;
using PeliculasReactAPI.Utilidades;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace PeliculasReactAPI.Controllers
{
    // Controlador para manejar operaciones relacionadas con cuentas de usuario
    // Ruta base: api/cuentas
    [Route("api/cuentas")]
    [ApiController]
    public class CuentasController : ControllerBase
    {
        // Servicios necesarios para la gestión de usuarios y autenticación
        private readonly UserManager<IdentityUser> userManager;      // Gestiona usuarios (crear, buscar, etc.)
        private readonly SignInManager<IdentityUser> signInManager;  // Gestiona inicio de sesión
        private readonly IConfiguration configuration;               // Accede a configuración (clave JWT)
        private readonly ApplicationDbContext context;               // Contexto de base de datos
        private readonly IMapper mapper;                             // Mapea entre entidades y DTOs
        private readonly RoleManager<IdentityRole> roleManager;      // Gestiona roles de usuario

        // Constructor: inyecta todas las dependencias necesarias
        public CuentasController(UserManager<IdentityUser> userManager,
            SignInManager<IdentityUser> signInManager,
            IConfiguration configuration,
            ApplicationDbContext context,
            IMapper mapper,
            RoleManager<IdentityRole> roleManager)
        {
            this.userManager = userManager;
            this.signInManager = signInManager;
            this.configuration = configuration;
            this.context = context;
            this.mapper = mapper;
            this.roleManager = roleManager;
        }

        // Endpoint para listar usuarios (solo accesible por administradores)
        [HttpGet("listadoUsuarios")]
        [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Policy = "EsAdmin")]
        public async Task<ActionResult<List<UsuarioDTO>>> ListadoUsuarios([FromQuery] PaginacionDTO paginacionDTO)
        {
            // Obtiene todos los usuarios de la base de datos
            var queryable = context.Users.AsQueryable();

            // Agrega información de paginación a las cabeceras de la respuesta
            await HttpContext.InsertarParametrosPaginacionEnCabecera(queryable);

            // Aplica ordenamiento por email y paginación, luego convierte a lista
            var usuarios = await queryable.OrderBy(x => x.Email).Paginar(paginacionDTO).ToListAsync();

            // Mapea los usuarios a DTOs y los retorna
            return mapper.Map<List<UsuarioDTO>>(usuarios);
        }

        // Endpoint para asignar rol de administrador a un usuario
        [HttpPost("HacerAdmin")]
        [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Policy = "EsAdmin")]
        public async Task<ActionResult> HacerAdmin([FromBody] string usuarioId)
        {
            // Busca el usuario por su ID
            var usuario = await userManager.FindByIdAsync(usuarioId);
            if (usuario == null)
            {
                return NotFound("Usuario no encontrado");
            }

            // Verifica si el rol "admin" existe, si no, lo crea
            if (!await roleManager.RoleExistsAsync("admin"))
            {
                await roleManager.CreateAsync(new IdentityRole("admin"));
            }

            // Asigna el rol de administrador al usuario
            await userManager.AddToRoleAsync(usuario, "admin");

            return NoContent(); // Retorna 204 (éxito sin contenido)
        }

        // Endpoint para remover el rol de administrador de un usuario
        [HttpPost("RemoverAdmin")]
        [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Policy = "EsAdmin")]
        public async Task<ActionResult> RemoverAdmin([FromBody] string usuarioId)
        {
            // Busca el usuario por su ID
            var usuario = await userManager.FindByIdAsync(usuarioId);
            if (usuario == null)
            {
                return NotFound("Usuario no encontrado");
            }

            // Remueve el rol de administrador
            await userManager.RemoveFromRoleAsync(usuario, "admin");
            return NoContent();
        }

        // Endpoint para registrar un nuevo usuario
        [HttpPost("crear")]
        public async Task<ActionResult<RespuestaAutenticacion>> Crear([FromBody] CredencialesUsuario credenciales)
        {
            // Crea un nuevo objeto IdentityUser con email como nombre de usuario
            var usuario = new IdentityUser { UserName = credenciales.Email, Email = credenciales.Email };

            // Intenta crear el usuario con la contraseña proporcionada
            var resultado = await userManager.CreateAsync(usuario, credenciales.Password);

            if (resultado.Succeeded)
            {
                // Si se creó exitosamente, genera y retorna un token JWT
                return await ConstruirToken(credenciales);
            }
            else
            {
                // Si hay errores, retorna los mensajes de error
                return BadRequest(resultado.Errors);
            }
        }

        // Endpoint para iniciar sesión
        [HttpPost("login")]
        public async Task<ActionResult<RespuestaAutenticacion>> Login([FromBody] CredencialesUsuario credenciales)
        {
            // Verifica las credenciales del usuario
            var resultado = await signInManager.PasswordSignInAsync(credenciales.Email, credenciales.Password,
                isPersistent: false,     // No mantener sesión persistente
                lockoutOnFailure: false); // No bloquear usuario tras fallos

            if (resultado.Succeeded)
            {
                // Si las credenciales son correctas, genera un token JWT
                return await ConstruirToken(credenciales);
            }
            else
            {
                return BadRequest("Login incorrecto");
            }
        }

        // Método privado para construir y firmar un token JWT
        private async Task<RespuestaAutenticacion> ConstruirToken(CredencialesUsuario credenciales)
        {
            // Lista de claims (información) que llevará el token
            var claims = new List<Claim>()
        {
            new Claim("email", credenciales.Email),        // Claim personalizado con email
            new Claim(ClaimTypes.Email, credenciales.Email) // Claim estándar de tipo email
        };

            // Busca el usuario por email
            var usuario = await userManager.FindByEmailAsync(credenciales.Email);

            // Agrega los roles del usuario como claims
            var roles = await userManager.GetRolesAsync(usuario);
            foreach (var rol in roles)
            {
                claims.Add(new Claim(ClaimTypes.Role, rol)); // Claim estándar para roles
                claims.Add(new Claim("role", rol));          // Claim personalizado para roles
            }

            // Agrega cualquier otro claim personalizado que tenga el usuario
            var claimsDB = await userManager.GetClaimsAsync(usuario);
            claims.AddRange(claimsDB);

            // Configura la clave de seguridad desde appsettings
            var llave = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["llavejwt"]));
            var creds = new SigningCredentials(llave, SecurityAlgorithms.HmacSha256);

            // Token válido por 1 año
            var expiracion = DateTime.UtcNow.AddYears(1);

            // Crea el token JWT
            var token = new JwtSecurityToken(issuer: null, audience: null, claims: claims,
                expires: expiracion, signingCredentials: creds);

            // Retorna el token serializado con su fecha de expiración
            return new RespuestaAutenticacion()
            {
                Token = new JwtSecurityTokenHandler().WriteToken(token),
                Expiracion = expiracion
            };
        }
    }
}


