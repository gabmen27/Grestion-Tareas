'use client'
import { useTareas } from '../providers/TareaProviders';

export default function TablaTareas() {
    const { tareas, cambiarEstado, eliminarTarea } = useTareas();

    return (
        <table border={1} style={{ width: '100%', color: 'white' }}>
            <thead>
                <tr>
                    <th>Título</th>
                    <th>Descripción</th>
                    <th>Estado</th>
                    <th>Acción</th>
                </tr>
            </thead>
            <tbody>
                {tareas.map((t: any) => (
                    <tr key={t.id}>
                        <td>{t.titulo}</td>
                        <td>{t.desc}</td>
                        <td>
                            <select value={t.estado} onChange={(e) => cambiarEstado(t.id, e.target.value)}>
                                <option value="Pendiente">Pendiente</option>
                                <option value="En Proceso">En Proceso</option>
                                <option value="Completada">Completada</option>
                            </select>
                        </td>
                        <td>
                            <button onClick={() => eliminarTarea(t.id)}>Eliminar</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}