// src/pages/DetallePlaneta.jsx

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export const DetallePlaneta = () => {
  const [detalle, setDetalle] = useState(null);
  const { uid } = useParams();

  useEffect(() => {
    const cargarDetallePlaneta = async () => {
      try {
        const response = await fetch(`https://www.swapi.tech/api/planets/${uid}`);
        if (!response.ok) {
          throw new Error("Error cargando detalle del planeta");
        }
        const data = await response.json();
        setDetalle(data.result.properties); // guarda las propiedades del planeta
      } catch (error) {
        console.error(error);
      }
    };

    cargarDetallePlaneta();
  }, [uid]); // cada vez que el 'uid' cambie

  const imageUrl = `https://starwars-visualguide.com/assets/img/planets/${uid}.jpg`;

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
            // El 'onError' es importante, especialmente para el planeta 1
            onError={(e) => { e.target.onerror = null; e.target.src = "https://starwars-visualguide.com/assets/img/placeholder.jpg" }}
          /> */}
        </div>
        <div className="col-12 col-md-6">
          <h1>{detalle.name}</h1>
          <p><strong>Population:</strong> {detalle.population}</p>
          <p><strong>Terrain:</strong> {detalle.terrain}</p>
          <p><strong>Climate:</strong> {detalle.climate}</p>
          <p><strong>Diameter:</strong> {detalle.diameter} km</p>
          <p><strong>Gravity:</strong> {detalle.gravity}</p>
          <p><strong>Orbital Period:</strong> {detalle.orbital_period} days</p>
          <p><strong>Rotation Period:</strong> {detalle.rotation_period} hours</p>
        </div>
      </div>
      <hr className="my-4" />
      <Link to="/" className="btn btn-primary">
        Home
      </Link>
    </div>
  );
};