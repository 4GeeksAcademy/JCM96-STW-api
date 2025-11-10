// src/components/Navbar.jsx

import React from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer"; // Importamos el hook

export const Navbar = () => {
  // obtenemos el store y la función dispatch de reducer global
  const { store, dispatch } = useGlobalReducer();

  // Función para manejar la eliminación de un favorito
  const handleEliminarFavorito = (favorito) => {
    dispatch({
      type: "ELIMINAR_FAVORITO",
      payload: favorito,
    });
  };

  return (
    <nav className="navbar navbar-light bg-light mb-3">
      <div className="container">
        {/* enlace a Home */}
        <Link to="/">
          <span className="navbar-brand mb-0 h1">Star Wars Blog</span>
        </Link>

        {/* Contenedor del Dropdown de Favoritos */}
        <div className="ms-auto">
          <div className="dropdown">
            
            {/* botón que abre el dropdown */}
            <button
              className="btn btn-primary dropdown-toggle"
              type="button"
              id="dropdownMenuButton"
              data-bs-toggle="dropdown" 
              aria-expanded="false"
            >
              Favorites

              <span className="badge bg-secondary ms-2">
                {store.favoritos.length}
              </span>
            </button>

            {/* lista (ul) que contiene los elementos del dropdown */}
            <ul
              className="dropdown-menu dropdown-menu-end" // dropdown-menu-end alinea el menú a la derecha
              aria-labelledby="dropdownMenuButton"
            >
              {/* usamos un operador ternario:
                no hay favoritos, muestra "(vacio)".
                 hay favoritos, los mapea.
              */}
              {store.favoritos.length === 0 ? (
                <li>
                  <span className="dropdown-item-text">(vacio)</span>
                </li>
              ) : (
                store.favoritos.map((fav, index) => (
                  <li key={index} className="dropdown-item d-flex justify-content-between align-items-center">
                    
                    {/* nombre del favorito */}
                    <span>{fav.name}</span>
                    
                    {/* botón para eliminar el favorito */}
                    <button
                      className="btn btn-sm btn-outline-danger ms-2"
                      onClick={() => handleEliminarFavorito(fav)}
                    >
                      🗑️
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};