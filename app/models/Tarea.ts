export interface Tarea {
    id: string;
    titulo: string;
    desc: string;
    estado: 'Pendiente' | 'En Proceso' | 'Completada';
}