import IndiceGeneros from "./generos/IndiceGeneros";
import LandingPage from "./LandingPage";
import CrearGenero from "./generos/CrearGenero";
import EditarGenero from "./generos/EditarGenero";
import IndiceActores from "./actores/IndiceActores";
import CrearActor from "./actores/CrearActores";
import EditarActor from "./actores/EditarActores";
import CrearCine from "./cines/CrearCines";
import EditarCine from "./cines/EditarCines";
import IndiceCines from "./cines/IndiceCines";
import CrearPelicula from "./peliculas/CrearPelicula";
import EditarPelicula from "./peliculas/EditarPelicula";
import FiltroPeliculas from "./peliculas/FiltroPeliculas";
import DetallePelicula from "./peliculas/DetallePelicula";
import path from "path";
import RedireccionarALanding from "./utils/RedireccionarALanding";
import Registro from "./auth/Registro";
import Login from "./auth/Login";
import IndiceUsuarios from "./utils/IndiceUsuarios";

const rutas = [   
   
    {path: '/generos/crear', componente: CrearGenero, esAdmin: true},
    {path: '/generos/editar/:id', componente: EditarGenero, esAdmin: true},
    {path: '/generos', componente: IndiceGeneros, esAdmin: true},

    {path: '/actores/crear', componente: CrearActor, esAdmin: true},
    {path: '/actores/editar/:id', componente: EditarActor,esAdmin: true},
    {path: '/actores', componente: IndiceActores,esAdmin: true},

    {path: '/cines/crear', componente: CrearCine,esAdmin: true},
    {path: '/cines/editar/:id', componente: EditarCine,esAdmin: true},
    {path: '/cines', componente: IndiceCines,esAdmin: true},

    {path: '/peliculas/crear', componente: CrearPelicula,esAdmin: true},
    {path: '/peliculas/editar/:id', componente: EditarPelicula,esAdmin: true},
    {path: '/peliculas/filtrar', componente: FiltroPeliculas},
    {path: '/pelicula/:id', componente: DetallePelicula}, 

    {path: '/registro', componente: Registro},
    {path: '/login', componente: Login},
    {path: '/usuarios', componente: IndiceUsuarios},

    {path: '/', componente: LandingPage},
    {path: '*', componente: RedireccionarALanding}
   
];

export default rutas;