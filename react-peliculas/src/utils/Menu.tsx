import Autorizado from "../auth/Autorizado"
import AutenticacionContext from '../auth/AutenticacionContext';
import { logout } from '../auth/manejadorJWT';
import { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom'
import Button from './Button';
import { useNavigate } from 'react-router-dom';


export default function Menu() {   
    const claseActiva = "active";
    const {actualizar, claims} = useContext(AutenticacionContext);
    const navigate = useNavigate();

    function obtenerNombreUsuario(): string {
        return claims.filter(x => x.nombre === "email")[0]?.valor;
    } 

    function handleLogout() {
        logout();
        actualizar([]);
        navigate('/login'); 
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">
                    React Películas
                </NavLink>
                <div className="collapse navbar-collapse" style={{display:'flex', justifyContent:'space-between'}}>
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <Autorizado role="admin" autorizado={
                            <>
                                <li className="nav-item">
                                <NavLink  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/generos">
                                    Géneros
                                </NavLink>
                                </li>  
                                <li className="nav-item">
                                    <NavLink  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/actores">
                                        Actores
                                    </NavLink>
                                </li>  
                                <li className="nav-item">
                                    <NavLink  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/cines">
                                        Cines
                                    </NavLink>
                                </li>                        
                                <li className="nav-item">
                                    <NavLink  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/peliculas/crear">
                                        Crear Peliculas
                                    </NavLink>
                                </li> 
                                 <li className="nav-item">
                                    <NavLink  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/usuarios">
                                        Usuarios
                                    </NavLink>
                                </li> 
                            </>
                        }/>                     
                       
                         <li className="nav-item">
                            <NavLink  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/peliculas/filtrar">
                                Filtrar Peliculas
                            </NavLink>
                        </li>                   
                    </ul>

                    <div className="d-flex">
                        <Autorizado
                            autorizado={<>
                            <span className="nav-link">Hola, {obtenerNombreUsuario()}</span>
                            <Button 
                            onClick={
                               handleLogout
                            }
                            className="nav-link btn btn-primary btn-sm">Log out</Button>
                            </>}
                            noAutorizado={<>
                                <Link to="/Registro" className="nav-link btn btn-link">
                                    Registro
                                        </Link>
                                <Link to="/Login" className="nav-link btn btn-link">
                                    Login
                                </Link>
                            </>}
                        />
                    </div>

                </div>
            </div>
        </nav>
    )
}