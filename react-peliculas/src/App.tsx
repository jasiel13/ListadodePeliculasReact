import { BrowserRouter, Route, Routes } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import Menu from './utils/Menu';
import rutas from './route-config';
import configurarValidaciones from './validaciones';
import AutenticacionContext from './auth/AutenticacionContext';
import { claim } from './auth/auth.model';
import { configurarInterceptor } from './utils/interceptores';
import { obtenerClaims } from './auth/manejadorJWT';

configurarValidaciones();
configurarInterceptor();

function App() {

   const [claims, setClaims] = useState<claim[]>([]);

  useEffect(() => {
    setClaims(obtenerClaims());
  }, [])

  function actualizar(claims: claim[]) {
    setClaims(claims);
  }

  function esAdmin() {
    return claims.findIndex(claim => claim.nombre === 'role' && claim.valor === 'admin') > -1;
  }

  const MensajeSinAcceso = () => (
    <div className="alert alert-danger mt-3">
      <h4>⚠️ Acceso Denegado</h4>
      <p>No tiene permisos de administrador para acceder a esta página.</p>
    </div>
  );

  return (
    <> 
     <BrowserRouter>

       <AutenticacionContext.Provider value={{ claims, actualizar }}>

        <Menu/>

          <div className="container">       
          
             <Routes>
              {rutas.map((ruta, index) => (
                <Route
                  key={index}
                  path={ruta.path}
                  element={
                    ruta.esAdmin && !esAdmin() ? (
                      <MensajeSinAcceso />
                    ) : (
                      <ruta.componente />
                    )
                  }
                />
              ))}
            </Routes>
                    
          </div> 

       </AutenticacionContext.Provider>  

     </BrowserRouter>       
    </>
  )

}

export default App;


