'use client'
import FormularioTarea from './components/FormularioTarea';
import TablaTareas from './components/TablaTareas';

export default function TareasPage() {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Gestión de Tareas (CEUTEC)</h1>
            <FormularioTarea />
            <TablaTareas />
        </div>
    );
}