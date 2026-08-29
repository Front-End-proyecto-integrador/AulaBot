import ModuloCrud from '../components/ModuloCrud'

const columnas = [
    { clave: 'estudiante', titulo: 'Estudiante' },
    { clave: 'curso',      titulo: 'Curso' },
    { clave: 'periodo',    titulo: 'Periodo' },
    { clave: 'fecha',      titulo: 'Fecha' },
    { clave: 'estado',     titulo: 'Estado', tipo: 'estado' },
]

const campos = [
    { clave: 'estudiante', titulo: 'Estudiante' },
    { clave: 'curso',      titulo: 'Curso' },
    { clave: 'periodo',    titulo: 'Periodo' },
    { clave: 'fecha',      titulo: 'Fecha de matrícula', tipo: 'date' },
    { clave: 'estado',     titulo: 'Estado', tipo: 'select', opciones: ['Activa', 'Completada', 'Cancelada'] },
]

function Matriculas({ matriculas, onCambiar }) {
    return (
        <ModuloCrud
            titulo="Matrículas"
            descripcion="Matrículas registradas por estudiante y curso"
            singular="Matrícula"
            tituloNuevo="Nueva matrícula"
            tituloEditar="Editar matrícula"
            columnas={columnas}
            campos={campos}
            filas={matriculas}
            onCambiar={onCambiar}
        />
    )
}

export default Matriculas
