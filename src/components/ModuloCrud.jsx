import { useState } from 'react'
import DataTable from './DataTable'
import FormularioModal from './FormularioModal'

// Página genérica de un módulo: título + tabla + acciones Nuevo / Editar / Eliminar.
// Los tres módulos (Estudiantes, Cursos y Matrículas) reutilizan este componente.
function ModuloCrud({ titulo, descripcion, singular, tituloNuevo, tituloEditar, columnas, campos, filas, onCambiar }) {
    // Fila que se está editando. null = no hay formulario abierto.
    const [enFormulario, setEnFormulario] = useState(null)
    // Fila que se está por eliminar (para pedir confirmación).
    const [porEliminar, setPorEliminar] = useState(null)

    const abrirNuevo = () => setEnFormulario({})

    const guardar = (valores) => {
        if (valores.id) {
            // Edición: reemplaza la fila existente.
            onCambiar(filas.map((f) => (f.id === valores.id ? valores : f)))
        } else {
            // Creación: genera un id nuevo a partir del mayor existente.
            const nuevoId = filas.reduce((max, f) => Math.max(max, f.id), 0) + 1
            onCambiar([...filas, { ...valores, id: nuevoId }])
        }
        setEnFormulario(null)
    }

    const eliminar = () => {
        onCambiar(filas.filter((f) => f.id !== porEliminar.id))
        setPorEliminar(null)
    }

    return (
        <section>
            <h1 className="text-2xl text-gray-900">{titulo}</h1>
            <p className="text-sm text-gray-500 mt-1">{descripcion}</p>

            <div className="mt-6">
                <DataTable
                    columnas={columnas}
                    filas={filas}
                    textoNuevo={singular}
                    onNuevo={abrirNuevo}
                    onEditar={setEnFormulario}
                    onEliminar={setPorEliminar}
                />
            </div>

            {enFormulario && (
                <FormularioModal
                    key={enFormulario.id ?? 'nuevo'}
                    titulo={enFormulario.id ? tituloEditar : tituloNuevo}
                    campos={campos}
                    valorInicial={enFormulario}
                    onGuardar={guardar}
                    onCancelar={() => setEnFormulario(null)}
                />
            )}

            {porEliminar && (
                <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg w-full max-w-sm p-5">
                        <h2 className="text-lg text-gray-900">Eliminar registro</h2>
                        <p className="text-sm text-gray-600 mt-2">
                            Esta acción no se puede deshacer. ¿Deseas continuar?
                        </p>

                        <div className="flex justify-end gap-2 mt-5">
                            <button
                                type="button"
                                onClick={() => setPorEliminar(null)}
                                className="text-sm text-gray-700 px-3 py-2 rounded-md hover:bg-gray-100 cursor-pointer transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="button"
                                onClick={eliminar}
                                className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded-md cursor-pointer transition-colors"
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default ModuloCrud
