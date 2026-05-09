'use client'
import { createContext, useContext, useState } from 'react';

export interface Tarea {
    id: string;
    titulo: string;
    descripcion: string;
    estado: 'Pendiente' | 'En Proceso' | 'Completada';
}

interface TareaContextType {
    tareas: Tarea[];
    agregarTarea: (titulo: string, descripcion: string) => void;
    cambiarEstado: (id: string, nuevoEstado: Tarea['estado']) => void;
    eliminarTarea: (id: string) => void;
}

export const TareaContext = createContext<TareaContextType | undefined>(undefined);

export const useTareas = () => {
    const context = useContext(TareaContext);
    if (!context) throw new Error("useTareas debe usarse dentro de un TareaProvider");
    return context;
};