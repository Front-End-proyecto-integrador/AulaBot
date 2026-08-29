import Badge from './Badge'

// Tabla reutilizable para los módulos de Estudiantes, Cursos y Matrículas.
//
// columnas -> [{ clave, titulo, tipo }]  (tipo 'estado' pinta un Badge)
// filas    -> arreglo de objetos con un campo id
// onNuevo / onEditar / onEliminar -> acciones que maneja la página padre
function DataTable({ columnas, filas, onNuevo, onEditar, onEliminar, textoNuevo = 'Nuevo' }) {
    return (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            {/* Barra de acciones de la tabla */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                <span className="text-sm text-gray-500">
                    {filas.length} {filas.length === 1 ? 'registro' : 'registros'}
                </span>

                <button
                    type="button"
                    onClick={onNuevo}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-md cursor-pointer transition-colors"
                >
                    + {textoNuevo}
                </button>
            </div>

            {/* La tabla se desplaza horizontalmente en pantallas pequeñas */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600">
                        <tr>
                            {columnas.map((col) => (
                                <th key={col.clave} className="px-4 py-2 font-medium whitespace-nowrap">
                                    {col.titulo}
                                </th>
                            ))}
                            <th className="px-4 py-2 font-medium text-right whitespace-nowrap">
                                Acciones
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {filas.length === 0 && (
                            <tr>
                                <td
                                    colSpan={columnas.length + 1}
                                    className="px-4 py-8 text-center text-gray-500"
                                >
                                    Todavía no hay registros.
                                </td>
                            </tr>
                        )}

                        {filas.map((fila) => (
                            <tr key={fila.id} className="hover:bg-gray-50">
                                {columnas.map((col) => (
                                    <td key={col.clave} className="px-4 py-2 text-gray-700 whitespace-nowrap">
                                        {col.tipo === 'estado'
                                            ? <Badge valor={fila[col.clave]} />
                                            : fila[col.clave]}
                                    </td>
                                ))}

                                {/* Acciones por fila */}
                                <td className="px-4 py-2 whitespace-nowrap text-right">
                                    <button
                                        type="button"
                                        onClick={() => onEditar(fila)}
                                        className="text-blue-600 hover:bg-blue-50 text-sm px-2 py-1 rounded cursor-pointer transition-colors"
                                    >
                                        Editar
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onEliminar(fila)}
                                        className="text-red-600 hover:bg-red-50 text-sm px-2 py-1 rounded ml-1 cursor-pointer transition-colors"
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default DataTable
