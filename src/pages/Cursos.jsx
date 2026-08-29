import ModuloCrud from '../components/ModuloCrud'

const columnas = [
    { clave: 'codigo',   titulo: 'Código' },
    { clave: 'nombre',   titulo: 'Curso' },
    { clave: 'docente',  titulo: 'Docente' },
    { clave: 'creditos', titulo: 'Créditos' },
    { clave: 'estado',   titulo: 'Estado', tipo: 'estado' },
]

const campos = [
    { clave: 'codigo',   titulo: 'Código' },
    { clave: 'nombre',   titulo: 'Nombre del curso' },
    { clave: 'docente',  titulo: 'Docente' },
    { clave: 'creditos', titulo: 'Créditos', tipo: 'number' },
    { clave: 'estado',   titulo: 'Estado', tipo: 'select', opciones: ['Activo', 'Inactivo'] },
]

function Cursos({ cursos, onCambiar }) {
    return (
        <ModuloCrud
            titulo="Cursos"
            descripcion="Oferta de cursos disponible en AulaBot"
            singular="Curso"
            tituloNuevo="Nuevo curso"
            tituloEditar="Editar curso"
            columnas={columnas}
            campos={campos}
            filas={cursos}
            onCambiar={onCambiar}
        />
    )
}

export default Cursos
