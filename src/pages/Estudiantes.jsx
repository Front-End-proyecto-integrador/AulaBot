import ModuloCrud from '../components/ModuloCrud'

const columnas = [
    { clave: 'nombre',    titulo: 'Nombre' },
    { clave: 'documento', titulo: 'Documento' },
    { clave: 'correo',    titulo: 'Correo' },
    { clave: 'programa',  titulo: 'Programa' },
    { clave: 'estado',    titulo: 'Estado', tipo: 'estado' },
]

const campos = [
    { clave: 'nombre',    titulo: 'Nombre completo' },
    { clave: 'documento', titulo: 'Documento' },
    { clave: 'correo',    titulo: 'Correo', tipo: 'email' },
    { clave: 'programa',  titulo: 'Programa' },
    { clave: 'estado',    titulo: 'Estado', tipo: 'select', opciones: ['Activo', 'Inactivo'] },
]

function Estudiantes({ estudiantes, onCambiar }) {
    return (
        <ModuloCrud
            titulo="Estudiantes"
            descripcion="Listado de estudiantes registrados en AulaBot"
            singular="Estudiante"
            tituloNuevo="Nuevo estudiante"
            tituloEditar="Editar estudiante"
            columnas={columnas}
            campos={campos}
            filas={estudiantes}
            onCambiar={onCambiar}
        />
    )
}

export default Estudiantes
