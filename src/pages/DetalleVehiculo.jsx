// src/pages/DetalleVehiculo.jsx

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export const DetalleVehiculo = () => {
  const [detalle, setDetalle] = useState(null);
  const { uid } = useParams(); // Obtiene el 'uid' de la URL

  useEffect(() => {
    const cargarDetalleVehiculo = async () => {
      try {
        const response = await fetch(`https://www.swapi.tech/api/vehicles/${uid}`);
        if (!response.ok) {
          throw new Error("Error cargando detalle del vehículo");
        }
        const data = await response.json();
        setDetalle(data.result.properties); // Guardamos las propiedades del vehículo
      } catch (error) {
        console.error(error);
      }
    };

    cargarDetalleVehiculo();
  }, [uid]); // Se ejecuta cada vez que el 'uid' cambie

  const imageUrl = `https://starwars-visualguide.com/assets/img/vehicles/${uid}.jpg`;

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
            onError={(e) => { e.target.onerror = null; e.target.src = "https://starwars-visualguide.com/assets/img/placeholder.jpg" }}
          /> */}
        </div>
        <div className="col-12 col-md-6">
          <h1>{detalle.name}</h1>
          <p><strong>Model:</strong> {detalle.model}</p>
          <p><strong>Manufacturer:</strong> {detalle.manufacturer}</p>
          <p><strong>Cost:</strong> {detalle.cost_in_credits} credits</p>
          <p><strong>Passengers:</strong> {detalle.passengers}</p>
          <p><strong>Vehicle Class:</strong> {detalle.vehicle_class}</p>
          <p><strong>Max Atmosphering Speed:</strong> {detalle.max_atmosphering_speed}</p>
          <p><strong>Length:</strong> {detalle.length} m</p>
        </div>
      </div>
      <hr className="my-4" />
      <Link to="/" className="btn btn-primary">
       Home
      </Link>
    </div>
  );
};