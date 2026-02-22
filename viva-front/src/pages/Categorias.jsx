  // src/pages/Categorias.jsx
  import React, { useEffect, useState } from "react";
  import api from "../api";

  export default function Categorias(){
    const [cats, setCats] = useState([]);

    useEffect(()=> {
      api.get("/categorias").then(res => setCats(res.data)).catch(()=>{});
    },[]);

    return (
      <>
        <h2 className="section-title">Categorías</h2>
        <div className="row g-3">
          {cats.map(c => (
            <div key={c.categoria_id} className="col-md-3">
              <div className="card card-custom p-3 text-center">
                {c.imagen_url && <img src={c.imagen_url} alt={c.nombre} style={{width:'100%', height:140, objectFit:'cover', borderRadius:8, marginBottom:10}} onError={e=>e.target.style.display='none'} />}
                <h6 className="fw-bold">{c.nombre}</h6>
                <p className="small text-muted">{c.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }
