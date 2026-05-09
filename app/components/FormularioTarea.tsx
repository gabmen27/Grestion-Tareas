'use client'
import { useState } from 'react';
import { useTareas } from '../providers/TareaProviders';

export default function FormularioTarea() {
    const { agregarTarea } = useTareas(); // Ahora ya no será null
    const [titulo, setTitulo] = useState("");
    const [desc, setDesc] = useState("");

    const guardar = () => {
        if (!titulo) return;
        agregarTarea(titulo, desc);
        setTitulo("");
        setDesc("");
    };

    return (
        <div style={{ padding: '10px', border: '1px solid white', marginBottom: '20px' }}>
            <input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Título" />
            <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Descripción" style={{ marginLeft: '10px' }} />
            <button onClick={guardar} style={{ marginLeft: '10px' }}>Agregar</button>
        </div>
    );
}