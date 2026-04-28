namespace PeliculasReactAPI.Utilidades
{   
    public class AlmacenadorArchivosLocal : IAlmacenadorArchivos
    {
        private readonly IWebHostEnvironment env;              // Proporciona información del entorno web (rutas, wwwroot)
        private readonly IHttpContextAccessor httpContextAccessor;  // Accede al contexto HTTP actual para generar URLs
      
        public AlmacenadorArchivosLocal(IWebHostEnvironment env, IHttpContextAccessor httpContextAccessor)
        {
            this.env = env;
            this.httpContextAccessor = httpContextAccessor;
        }      
        public Task BorrarArchivo(string ruta, string contenedor)
        {
            // Si la ruta está vacía o es nula, no hacer nada
            if (string.IsNullOrEmpty(ruta))
            {
                return Task.CompletedTask;
            }

            // Extrae solo el nombre del archivo de la ruta completa (elimina la parte de la URL)
            var nombreArchivo = Path.GetFileName(ruta);

            // Construye la ruta física completa en el servidor
            // Ejemplo: C:\MiApp\wwwroot\peliculas\archivo123.jpg
            var directorioArchivo = Path.Combine(env.WebRootPath, contenedor, nombreArchivo);

            // Si el archivo existe físicamente, lo elimina
            if (File.Exists(directorioArchivo))
            {
                File.Delete(directorioArchivo);
            }

            return Task.CompletedTask;
        }      
        public async Task<string> EditarArchivo(string contenedor, IFormFile archivo, string ruta)
        {
            // Primero elimina el archivo antiguo
            await BorrarArchivo(ruta, contenedor);

            // Luego guarda el nuevo archivo y retorna su ruta
            return await GuardarArchivo(contenedor, archivo);
        }      
        public async Task<string> GuardarArchivo(string contenedor, IFormFile archivo)
        {
            // Obtiene la extensión del archivo original (ej: .jpg, .png)
            var extension = Path.GetExtension(archivo.FileName);

            // Genera un nombre único usando GUID para evitar conflictos
            // Ejemplo: "123e4567-e89b-12d3-a456-426614174000.jpg"
            var nombreArchivo = $"{Guid.NewGuid()}{extension}";

            // Construye la ruta física de la carpeta en wwwroot
            // Ejemplo: "C:\MiApp\wwwroot\peliculas"
            string folder = Path.Combine(env.WebRootPath, contenedor);

            // Si la carpeta no existe, la crea
            if (!Directory.Exists(folder))
            {
                Directory.CreateDirectory(folder);
            }

            // Ruta física completa donde se guardará el archivo
            string ruta = Path.Combine(folder, nombreArchivo);

            // Guarda el archivo en el disco
            using (var memoryStream = new MemoryStream())
            {
                // Copia el contenido del archivo a un MemoryStream
                await archivo.CopyToAsync(memoryStream);
                var contenido = memoryStream.ToArray();

                // Escribe todos los bytes en el archivo físico
                await File.WriteAllBytesAsync(ruta, contenido);
            }

            // Construye la URL pública para acceder al archivo desde el navegador
            // Obtiene el esquema (http/https) y el host (dominio/puerto) de la petición actual
            var urlActual = $"{httpContextAccessor.HttpContext.Request.Scheme}://{httpContextAccessor.HttpContext.Request.Host}";

            // Combina la URL base con la ruta del archivo
            // Ejemplo: "https://miapi.com/peliculas/123e4567.jpg"
            var rutaParaDB = Path.Combine(urlActual, contenedor, nombreArchivo).Replace("\\", "/");

            return rutaParaDB;  // Retorna la URL pública para guardar en la base de datos
        }
    }
}
