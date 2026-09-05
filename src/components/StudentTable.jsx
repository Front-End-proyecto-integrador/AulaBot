export default function StudentTable({ students, onDelete }) {
  console.log('Datos recibidos de Supabase:', students);
  if (!students || students.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 border border-gray-200 rounded-lg">
        No hay estudiantes registrados.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto shadow-sm rounded-xl border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 bg-white text-sm">
        <thead className="bg-slate-50">
          <tr>
          <th scope="col" className="px-6 py-3.5 text-left font-semibold text-gray-600 uppercase tracking-wider text-xs">
              #
            </th>
            <th scope="col" className="px-6 py-3.5 text-left font-semibold text-gray-600 uppercase tracking-wider text-xs">
              ID
            </th>
            <th scope="col" className="px-6 py-3.5 text-left font-semibold text-gray-600 uppercase tracking-wider text-xs">
              Nombre
            </th>
            <th scope="col" className="px-6 py-3.5 text-left font-semibold text-gray-600 uppercase tracking-wider text-xs">
              Apellido
            </th>
            <th scope="col" className="px-6 py-3.5 text-left font-semibold text-gray-600 uppercase tracking-wider text-xs">
              Email
            </th>
            <th scope="col" className="px-6 py-3.5 text-center font-semibold text-gray-600 uppercase tracking-wider text-xs">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {students.map((student, index) => (
            /* 1. Solución al Warning de React añadiendo la propiedad unique key */
            <tr key={student.studentId} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{index + 1}</td>
              {/* 2. Columnas ordenadas correctamente para alinearse con TH */}
              <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                {student.studentId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                {student.firstName || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                {student.lastName || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                {student.email || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-center">
                <button
                  type="button"
                  onClick={() => onDelete(student.studentId)}
                  className="inline-flex items-center rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100 border border-red-200 transition-colors"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}