// Los ítems del menú. Están en un array para no repetir el <li> cuatro veces:
// si mañana agregas "Reportes", solo agregas una línea acá.
const items = [
    { id: 'dashboard',    label: 'Dashboard' },
    { id: 'estudiantes',  label: 'Estudiantes' },
    { id: 'cursos',       label: 'Cursos' },
    { id: 'matriculas',   label: 'Matrículas' },
]

function NavMenu({ activo, onCambiar }) {
    return (
        <nav className="flex-1">
            <ul className="space-y-1">
                {items.map((item) => {
                    const esActivo = item.id === activo

                    return (
                        <li key={item.id}>
                            <button
                                type="button"
                                onClick={() => onCambiar(item.id)}
                                className={
                                    'w-full text-left px-3 py-2 rounded-md text-sm transition-colors cursor-pointer ' +
                                    (esActivo
                                        ? 'bg-blue-600 text-white font-medium'
                                        : 'text-blue-100 hover:bg-blue-900')
                                }
                            >
                                {item.label}
                            </button>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}

export default NavMenu
