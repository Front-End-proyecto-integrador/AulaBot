import { useState } from 'react'

// Formulario en ventana modal, usado tanto para crear como para editar.
//
// campos -> [{ clave, titulo, tipo, opciones }]
//           tipo: 'text' | 'email' | 'number' | 'date' | 'select'
// valorInicial -> objeto con los datos de la fila (vacío cuando es "Nuevo")
function FormularioModal({ titulo, campos, valorInicial, onGuardar, onCancelar }) {
    const [valores, setValores] = useState(valorInicial)

    const cambiar = (clave, valor) => {
        setValores((anterior) => ({ ...anterior, [clave]: valor }))
    }

    const enviar = (evento) => {
        evento.preventDefault()
        onGuardar(valores)
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg w-full max-w-md max-h-full overflow-y-auto">
                <h2 className="text-lg text-gray-900 px-5 py-3 border-b border-gray-200">
                    {titulo}
                </h2>

                <form onSubmit={enviar} className="p-5 space-y-4">
                    {campos.map((campo) => (
                        <div key={campo.clave}>
                            <label
                                htmlFor={campo.clave}
                                className="block text-sm text-gray-700 mb-1"
                            >
                                {campo.titulo}
                            </label>

                            {campo.tipo === 'select' ? (
                                <select
                                    id={campo.clave}
                                    required
                                    value={valores[campo.clave] ?? ''}
                                    onChange={(e) => cambiar(campo.clave, e.target.value)}
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Selecciona una opción</option>
                                    {campo.opciones.map((opcion) => (
                                        <option key={opcion} value={opcion}>
                                            {opcion}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <input
                                    id={campo.clave}
                                    type={campo.tipo ?? 'text'}
                                    required
                                    value={valores[campo.clave] ?? ''}
                                    onChange={(e) => cambiar(campo.clave, e.target.value)}
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            )}
                        </div>
                    ))}

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onCancelar}
                            className="text-sm text-gray-700 px-3 py-2 rounded-md hover:bg-gray-100 cursor-pointer transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md cursor-pointer transition-colors"
                        >
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default FormularioModal
