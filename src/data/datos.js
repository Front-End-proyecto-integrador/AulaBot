// Datos de ejemplo (dummy). Cuando exista la API, esto se reemplaza por un fetch.

export const ESTUDIANTES_INICIALES = [
    { id: 1, nombre: 'Ana María Restrepo', documento: '1001234567', correo: 'ana.restrepo@aulabot.co',   programa: 'Desarrollo de Software', estado: 'Activo' },
    { id: 2, nombre: 'Carlos Herrera',     documento: '1009876543', correo: 'carlos.herrera@aulabot.co', programa: 'Diseño Gráfico',         estado: 'Activo' },
    { id: 3, nombre: 'Laura Gómez',        documento: '1002468101', correo: 'laura.gomez@aulabot.co',    programa: 'Desarrollo de Software', estado: 'Inactivo' },
    { id: 4, nombre: 'Julián Betancur',    documento: '1003692581', correo: 'julian.betancur@aulabot.co',programa: 'Redes y Telemática',     estado: 'Activo' },
    { id: 5, nombre: 'Valentina Ospina',   documento: '1007531598', correo: 'valentina.ospina@aulabot.co',programa: 'Analítica de Datos',    estado: 'Activo' },
]

export const CURSOS_INICIALES = [
    { id: 1, codigo: 'FE-201', nombre: 'Frontend II con React', docente: 'Diego Alzate',   creditos: 4, estado: 'Activo' },
    { id: 2, codigo: 'BD-105', nombre: 'Bases de Datos',        docente: 'Marcela Ruiz',   creditos: 3, estado: 'Activo' },
    { id: 3, codigo: 'UX-110', nombre: 'Diseño de Interfaces',  docente: 'Sara Montoya',   creditos: 2, estado: 'Inactivo' },
    { id: 4, codigo: 'BE-220', nombre: 'Backend con Node.js',   docente: 'Andrés Quintero',creditos: 4, estado: 'Activo' },
    { id: 5, codigo: 'QA-130', nombre: 'Pruebas de Software',   docente: 'Paula Cárdenas', creditos: 3, estado: 'Activo' },
]

export const MATRICULAS_INICIALES = [
    { id: 1, estudiante: 'Ana María Restrepo', curso: 'Frontend II con React', periodo: '2026-2', fecha: '2026-08-01', estado: 'Activa' },
    { id: 2, estudiante: 'Carlos Herrera',     curso: 'Diseño de Interfaces',  periodo: '2026-2', fecha: '2026-08-03', estado: 'Activa' },
    { id: 3, estudiante: 'Laura Gómez',        curso: 'Bases de Datos',        periodo: '2026-1', fecha: '2026-02-10', estado: 'Completada' },
    { id: 4, estudiante: 'Julián Betancur',    curso: 'Backend con Node.js',   periodo: '2026-2', fecha: '2026-08-05', estado: 'Cancelada' },
    { id: 5, estudiante: 'Valentina Ospina',   curso: 'Pruebas de Software',   periodo: '2026-2', fecha: '2026-08-06', estado: 'Activa' },
]
