import { useState } from 'react'
import MainLayout from './layout/MainLayout'
import Dashboard from './pages/Dashboard'
import Estudiantes from './pages/Estudiantes'
import Cursos from './pages/Cursos'
import Matriculas from './pages/Matriculas'
import {
    ESTUDIANTES_INICIALES,
    CURSOS_INICIALES,
    MATRICULAS_INICIALES,
} from './data/datos'

function App() {
    // Qué sección del menú está seleccionada.
    const [seccion, setSeccion] = useState('dashboard')

    // Los datos viven acá para que el Dashboard y los módulos vean lo mismo.
    const [estudiantes, setEstudiantes] = useState(ESTUDIANTES_INICIALES)
    const [cursos, setCursos] = useState(CURSOS_INICIALES)
    const [matriculas, setMatriculas] = useState(MATRICULAS_INICIALES)

    // Decide qué renderizar según la sección activa.
    const contenido = {
        dashboard: (
            <Dashboard
                estudiantes={estudiantes}
                cursos={cursos}
                matriculas={matriculas}
            />
        ),
        estudiantes: (
            <Estudiantes estudiantes={estudiantes} onCambiar={setEstudiantes} />
        ),
        cursos: (
            <Cursos cursos={cursos} onCambiar={setCursos} />
        ),
        matriculas: (
            <Matriculas matriculas={matriculas} onCambiar={setMatriculas} />
        ),
    }

    return (
        <MainLayout activo={seccion} onCambiar={setSeccion}>
            {contenido[seccion]}
        </MainLayout>
    )
}

export default App
