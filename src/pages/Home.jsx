// src/pages/Home.jsx

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Para los enlaces a las vistas de detalle
import useGlobalReducer from "../hooks/useGlobalReducer.jsx"; // Para agregar favoritos

// Componente de la tarjeta (Card)
// Podemos mover esto a su propio archivo (ej: src/components/Card.jsx) luego,
// pero por velocidad, lo definimos aquí.
const Card = ({ item, tipo }) => {
  const { store, dispatch } = useGlobalReducer();

  // Las imágenes de https://starwars-visualguide.com/
  const imageUrl = `https://starwars-visualguide.com/assets/img/${tipo === 'people' ? 'characters' : tipo}/${item.uid}.jpg`;

  // verifica si el item ya estaen fav
  const esFavorito = store.favoritos.some(fav => fav.uid === item.uid && fav.type === tipo);

  const agregarFavorito = () => {
    dispatch({
      type: 'AGREGAR_FAVORITO',
      payload: { 
        uid: item.uid, 
        name: item.name, 
        type: tipo,
        // guarda el 'link' para el dropdown de favoritos
        link: `/${tipo}/${item.uid}` 
      }
    });
  };

  const eliminarFavorito = () => {
    dispatch({
      type: 'ELIMINAR_FAVORITO',
      payload: { uid: item.uid, type: tipo } 
    });
  };

  return (
    <div className="card" style={{ minWidth: "18rem", margin: "0 10px 10px 0" }}>
      {/* <img 
        src={imageUrl} 
        className="card-img-top" 
        alt={item.name} 
        onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/400x200?text=No+Image" }}
      /> */}
      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>
        
        <div className="d-flex justify-content-between">
          <Link to={`/${tipo}/${item.uid}`} className="btn btn-outline-primary">
            Learn more!
          </Link>
          <button 
            className={`btn ${esFavorito ? 'btn-warning' : 'btn-outline-warning'}`} 
            onClick={esFavorito ? eliminarFavorito : agregarFavorito}
          >
            {esFavorito ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  );
};



export const Home = () => {
  // estados para guardar las listas de la API
  const [people, setPeople] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  // useEffect para cargar los datos cuando el componente se monta
  useEffect(() => {
    // Función para cargar datos (la separamos para más claridad)
    const cargarDatos = async (endpoint, setState) => {
      try {
        const response = await fetch(`https://www.swapi.tech/api/${endpoint}`);
        if (!response.ok) {
          throw new Error(`Error ${response.status}: No se pudo cargar ${endpoint}`);
        }
        const data = await response.json();
        // la API de swapi.tech devuelve los resultados en data.results
        setState(data.results);
      } catch (error) {
        console.error("Error al cargar datos:", error);
      }
    };

    // llamamos a la función para cada tipo de dato
    cargarDatos("people", setPeople);
    cargarDatos("planets", setPlanets);
    cargarDatos("vehicles", setVehicles);

  }, []); // array vacío [] asegura que esto solo se ejecute UNA VEZ

  return (
    <div className="container mt-5">
      {/* Sección de Personajes */}
      <h2>Characters</h2>
      <div className="d-flex flex-nowrap overflow-auto py-3">
        {people.length > 0 ? (
          people.map((person) => (
            <Card key={person.uid} item={person} tipo="people" />
          ))
        ) : (
          <p>Loading characters...</p>
        )}
      </div>

      {/* Sección de Planetas */}
      <h2 className="mt-4">Planets</h2>
      <div className="d-flex flex-nowrap overflow-auto py-3">
        {planets.length > 0 ? (
          planets.map((planet) => (
            <Card key={planet.uid} item={planet} tipo="planets" />
          ))
        ) : (
          <p>Loading planets...</p>
        )}
      </div>

      {/* sección de Vehículos */}
      <h2 className="mt-4">Vehicles</h2>
      <div className="d-flex flex-nowrap overflow-auto py-3">
        {vehicles.length > 0 ? (
          vehicles.map((vehicle) => (
            <Card key={vehicle.uid} item={vehicle} tipo="vehicles" />
          ))
        ) : (
          <p>Loading vehicles...</p>
        )}
      </div>
    </div>
  );
};