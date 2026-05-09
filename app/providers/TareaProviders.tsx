'use client'
import { createContext, useContext, useState, useEffect } from 'react';
import { Tarea } from '../models/Tarea';
import { View } from '../models/View';

// Iniciamos en null pero lo llenaremos en el Provider
export const TareaContext = createContext(null as any);

export const useTareas = () => {
    const context = useContext(TareaContext);
    if (!context) return {}; // Evita que truene si es null
    return context;
};

export default function TareaProvider({ children }: View) {
    const [tareas, setTareas] = useState<Tarea[]>([]);

    useEffect(() => {
        setTareas([
            { id: '1', titulo: 'Tarea de Clase', desc: 'Context API', estado: 'Pendiente' }
        ]);
    }, []);

    const agregarTarea = (titulo: string, descripcion: string) => {
        const nueva: Tarea = {
            id: Date.now().toString(),
            titulo,
            desc: descripcion,
            estado: 'Pendiente'
        };
        setTareas([...tareas, nueva]);
    };

    const cambiarEstado = (id: string, nuevoEstado: any) => {
        setTareas(tareas.map(t => t.id === id ? { ...t, estado: nuevoEstado } : t));
    };

    const eliminarTarea = (id: string) => {
        setTareas(tareas.filter(t => t.id !== id));
    };

    return (
        <TareaContext.Provider value={{ tareas, agregarTarea, cambiarEstado, eliminarTarea }}>
            {children}
        </TareaContext.Provider>
    );
}