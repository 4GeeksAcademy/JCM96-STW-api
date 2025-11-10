// src/pages/DetallePersona.jsx

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export const DetallePersona = () => {
  const [detalle, setDetalle] = useState(null);
  const { uid } = useParams(); // obtiene el 'uid' de la URL uniodo a routes.jsx

  useEffect(() => {
    const cargarDetalle = async () => {
      try {
        const response = await fetch(`https://www.swapi.tech/api/people/${uid}`);
        if (!response.ok) {
          throw new Error("Error cargando detalle");
        }
        const data = await response.json();
        setDetalle(data.result.properties); 
      } catch (error) {
        console.error(error);
      }
    };

    cargarDetalle();
  }, [uid]); //se ejecuta cada vez que el 'uid' cambie

  const imageUrl = `https://starwars-visualguide.com/assets/img/characters/${uid}.jpg`;

  if (!detalle) {
    return <div className="container text-center"><h1>cargando...</h1></div>;
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12 col-md-6">
          {/* <img 
            src={imageUrl} 
            className="img-fluid rounded" 
            alt={detalle.name} 
            onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/800x600?text=No+Image" }}
          /> */}
        </div>
        <div className="col-12 col-md-6">
          <h1>{detalle.name}</h1>
          <p>Height: {detalle.height} cm</p>
          <p>Mass: {detalle.mass} kg</p>
          <p>Hair Color: {detalle.hair_color}</p>
          <p>Skin Color: {detalle.skin_color}</p>
          <p>Eye Color: {detalle.eye_color}</p>
          <p>Birth Year: {detalle.birth_year}</p>
          <p>Gender: {detalle.gender}</p>
        </div>
      </div>
      <hr className="my-4" />
      <Link to="/" className="btn btn-primary">
        Home
      </Link>
    </div>
  );
};