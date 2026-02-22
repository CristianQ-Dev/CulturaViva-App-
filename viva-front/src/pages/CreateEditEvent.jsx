import React, { useEffect, useState, useContext } from 'react';
import api from '../api';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function CreateEditEvent(){
  const { id } = useParams(); // si hay id -> edit
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState({ nombre:'', fecha:'', hora:'', descripcion:'', categoria_id:'', lugar_id:'' });
  const [cats, setCats] = useState([]);
  const [places, setPlaces] = useState([]);
  const navigate = useNavigate();

  useEffect(()=> {
    (async ()=> {
      try {
        const [cRes, lRes] = await Promise.all([api.get('/categorias'), api.get('/lugares')]);
        setCats(cRes.data); setPlaces(lRes.data);
        if (id) {
          const ev = await api.get(`/eventos/${id}`);
          setForm({
            nombre: ev.data.nombre,
            fecha: ev.data.fecha,
            hora: ev.data.hora || '',
            descripcion: ev.data.descripcion || '',
            categoria_id: ev.data.categoria_id || '',
            lugar_id: ev.data.lugar_id || ''
          });
        }
      } catch (e) { console.error(e); }
    })();
  },[id]);

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const payload = { ...form, organizador_id: user.usuario_id };
      if (id) {
        await api.put(`/eventos/${id}`, payload);
        alert('Evento actualizado');
      } else {
        await api.post('/eventos', payload);
        alert('Evento creado');
      }
      navigate('/events');
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error');
    }
  };

  return (
    <div style={{maxWidth:720, margin:'20px auto'}}>
      <h2>{id ? 'Editar evento' : 'Crear evento'}</h2>
      <form onSubmit={handleSubmit} style={{display:'grid', gap:8}}>
        <input placeholder="Nombre" value={form.nombre} onChange={e=>setForm({...form, nombre:e.target.value})} required/>
        <input type="date" value={form.fecha} onChange={e=>setForm({...form, fecha:e.target.value})} required/>
        <input type="time" value={form.hora} onChange={e=>setForm({...form, hora:e.target.value})}/>
        <textarea placeholder="Descripción" value={form.descripcion} onChange={e=>setForm({...form, descripcion:e.target.value})}/>
        <select value={form.categoria_id} onChange={e=>setForm({...form, categoria_id:e.target.value})}>
          <option value="">Selecciona categoría</option>
          {cats.map(c=> <option key={c.categoria_id} value={c.categoria_id}>{c.nombre}</option>)}
        </select>
        <select value={form.lugar_id} onChange={e=>setForm({...form, lugar_id:e.target.value})}>
          <option value="">Selecciona lugar</option>
          {places.map(p=> <option key={p.lugar_id} value={p.lugar_id}>{p.nombre}</option>)}
        </select>
        <button type="submit">{id ? 'Actualizar' : 'Crear'}</button>
      </form>
    </div>
  );
}
