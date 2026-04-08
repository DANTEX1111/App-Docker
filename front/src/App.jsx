import { useState, useEffect } from 'react';

// API request will be routed by Nginx via /api/ to the backend on port 3000
const API = "/api/items";

function App() {
  const [items, setItems] = useState([]);
  const [nombre, setNombre] = useState('');

  const cargar = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error("Error cargando items: ", error);
    }
  };

  const agregar = async (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;
    
    try {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre })
      });
      setNombre('');
      cargar();
    } catch (error) {
      console.error("Error agregando item: ", error);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  return (
    <div className="app-container">
      <h1>Lista de Items</h1>
      
      <form className="input-group" onSubmit={agregar}>
        <input 
          type="text" 
          placeholder="Nuevo item..." 
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>

      <ul className="items-list">
        {items.map((item) => (
          <li key={item._id || Math.random()} className="item-card">
            {item.nombre}
          </li>
        ))}
        {items.length === 0 && (
          <li className="item-card" style={{ justifyContent: 'center', color: '#8b949e' }}>
            No hay items. Agrega uno arriba.
          </li>
        )}
      </ul>
    </div>
  );
}

export default App;
