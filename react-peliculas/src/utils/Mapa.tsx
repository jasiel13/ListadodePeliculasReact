import { MapContainer, Marker, Popup, TileLayer, useMapEvent } from "react-leaflet"
import L from 'leaflet'
import icon from 'leaflet/dist/images/marker-icon.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'
import 'leaflet/dist/leaflet.css';
import { coordenadaDTO } from './coordenadas.model'
import { useState, useEffect } from "react";

// Configura el ícono por defecto del marcador
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [16, 37] // Punto donde se ancla el icono
});

// Aplica el ícono por defecto a todos los marcadores
L.Marker.prototype.options.icon = DefaultIcon;

// Componente principal del mapa
export default function Mapa(props: mapaProps) {

    // Estado local de coordenadas
    const [coordenadas, setCoordenadas] = useState<coordenadaDTO[]>(props.coordenadas || []);
    
    // Sincroniza props con el estado
    useEffect(() => {
        setCoordenadas(props.coordenadas || []);
    }, [props.coordenadas]);

    // Define tamaño del mapa con valores por defecto
    const altura = props.height || '500px';
    const ancho = props.width || '100%';

    return (
        <div style={{ height: altura, width: ancho }}>  
            <MapContainer
                center={[18.467455, -69.931242]} // Centro inicial del mapa
                zoom={14} // Nivel de zoom
                style={{ height: '100%', width: '100%' }}  
                scrollWheelZoom={false} // Desactiva zoom con scroll
            >
                {/* Capa del mapa (OpenStreetMap) */}
                <TileLayer 
                    attribution="React Películas"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {/* Permite seleccionar punto si no es solo lectura */}
                {!props.soloLectura && 
                    <ClickMapa setPunto={coordenadas => {
                        // Guarda solo un punto
                        setCoordenadas([coordenadas]);

                        // Ejecuta callback si existe
                        if (props.manejarClickMapa) {
                            props.manejarClickMapa(coordenadas);
                        }
                    }} />
                }

                {/* Renderiza marcadores */}
                {Array.isArray(coordenadas) && coordenadas.map(coordenada => 
                    <Marcador 
                        key={coordenada.lat + coordenada.lng} // Key única
                        {...coordenada}
                    />
                )}
            </MapContainer>
        </div>
    );
}

// Props del componente
interface mapaProps {
    height?: string;
    width?: string; // Ancho opcional
    coordenadas?: coordenadaDTO[];
    manejarClickMapa?(coordenadas: coordenadaDTO): void; // Callback al hacer click
    soloLectura?: boolean; // Modo solo visualización
}

// Valores por defecto
Mapa.defaultProps = {
    height: '500px',
    width: '100%',
    soloLectura: false,
    coordenadas: [],
    manejarClickMapa: () => { }
}

// Componente para detectar clicks en el mapa
function ClickMapa(props: clickMapaProps) {

    // Escucha el evento click en el mapa
    useMapEvent('click', e => {
        // Envía coordenadas al padre
        props.setPunto({ lat: e.latlng.lat, lng: e.latlng.lng })
    })

    return null; // No renderiza nada
}

// Props del click
interface clickMapaProps {
    setPunto(coordenadas: coordenadaDTO): void;
}

// Componente para renderizar un marcador
function Marcador(props: coordenadaDTO) {
    return (
        <Marker position={[props.lat, props.lng]}>
            {/* Muestra popup solo si hay nombre */}
            {props.nombre ? 
                <Popup>{props.nombre}</Popup> : 
                null
            }
        </Marker>
    )
}