import React, { useEffect, useState } from "react";
import api from "../api";

export default function Lugares(){
  const [lugares, setLugares] = useState([]);

  useEffect(()=> {
    api.get("/lugares").then(res => setLugares(res.data)).catch(()=>{});
  },[]);

  return (
    <>
      <h2 className="section-title"><i className="bi bi-geo-alt"></i> Lugares</h2>
      <div className="row g-3">
        {lugares.map(l => (
          <div key={l.lugar_id} className="col-md-4">
            <div className="card card-custom p-3">
              <h5>{l.nombre}</h5>
              <p className="small"><i className="bi bi-geo-alt"></i> {l.direccion} • {l.ciudad}</p>
              <p className="text-muted small">Capacidad: {l.capacidad || "N/A"}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
