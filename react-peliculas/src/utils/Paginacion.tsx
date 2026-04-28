import { useEffect, useState } from "react";

// Componente de paginación reutilizable
export default function Paginacion(props: paginacionProps) {

    // Estado que contiene los links a mostrar
    const [listadoLinks, setListadoLinks] = useState<modeloLink[]>([]);
    
    // Se ejecuta cuando cambian las props relevantes
    useEffect(() => {
        const links: modeloLink[] = [];
        
        // Botón "Anterior"
        links.push({
            texto: 'Anterior',
            habilitado: props.paginaActual > 1, // Solo activo si no es la primera página
            pagina: props.paginaActual - 1,
            activo: false
        });

        // Genera los números de página
        for (let i = 1; i <= props.cantidadTotalDePaginas; i++) {

            // Calcula distancia respecto a la página actual
            const distancia = Math.abs(i - props.paginaActual);

            // Radio de páginas a mostrar (ej: 3 antes y después)
            const radio = props.radio || 3;
            
            // Solo muestra páginas dentro del rango
            if (distancia <= radio) {
                links.push({
                    texto: `${i}`,
                    activo: props.paginaActual === i, // Marca como activa
                    habilitado: true, 
                    pagina: i
                });
            }
        }

        // Botón "Siguiente"
        links.push({
            texto: 'Siguiente',
            pagina: props.paginaActual + 1,
            habilitado: props.paginaActual < props.cantidadTotalDePaginas, // Solo si no es la última
            activo: false
        });

        // Guarda los links generados
        setListadoLinks(links);

    }, [props.paginaActual, props.cantidadTotalDePaginas, props.radio]);

    // Devuelve la clase CSS según estado
    function obtenerClase(link: modeloLink){
        if (link.activo) return "active";
        if (!link.habilitado) return "disabled";
        return "";
    }

    // Maneja el cambio de página
    function seleccionarPagina(link: modeloLink){

        // No hace nada si ya está en la misma página
        if (link.pagina === props.paginaActual) return;

        // No permite click si está deshabilitado
        if (!link.habilitado) return;

        // Llama al callback del padre
        props.onChange(link.pagina);
    }

    return (
        <nav aria-label="Page navigation">
            <ul className="pagination justify-content-center">

                {/* Renderiza todos los links */}
                {listadoLinks.map((link, index) => (
                    <li 
                        key={index} // Índice como key
                        className={`page-item ${obtenerClase(link)}`}
                        onClick={() => seleccionarPagina(link)}
                    >
                        <span 
                            className="page-link"
                            // Cambia cursor según estado
                            style={{ cursor: link.habilitado ? 'pointer' : 'not-allowed' }}
                        >
                            {link.texto}
                        </span>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

// Modelo de cada link de paginación
interface modeloLink {
    pagina: number;
    habilitado: boolean;
    texto: string;
    activo: boolean;
}

// Props del componente
interface paginacionProps {
    paginaActual: number;
    cantidadTotalDePaginas: number;
    radio?: number; // Cantidad de páginas alrededor
    onChange(pagina: number): void; // Callback al cambiar página
}

// Valor por defecto del radio
Paginacion.defaultProps = {
    radio: 3
}