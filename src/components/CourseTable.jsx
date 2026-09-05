export default function CourseTable({ courses, onDelete }) {
  if (!courses || courses.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 border border-gray-200 rounded-lg bg-white shadow-sm">
        No hay cursos registrados.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto shadow-sm rounded-xl border border-gray-200 bg-white">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="px-6 py-3.5 text-left font-semibold text-gray-600 uppercase tracking-wider text-xs">
              ID
            </th>
            <th scope="col" className="px-6 py-3.5 text-left font-semibold text-gray-600 uppercase tracking-wider text-xs">
              Código
            </th>
            <th scope="col" className="px-6 py-3.5 text-left font-semibold text-gray-600 uppercase tracking-wider text-xs">
              Nombre
            </th>
            <th scope="col" className="px-6 py-3.5 text-left font-semibold text-gray-600 uppercase tracking-wider text-xs">
              Descripción
            </th>
            <th scope="col" className="px-6 py-3.5 text-center font-semibold text-gray-600 uppercase tracking-wider text-xs">
              Capacidad
            </th>
            <th scope="col" className="px-6 py-3.5 text-center font-semibold text-gray-600 uppercase tracking-wider text-xs">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {courses.map((course) => (
            <tr key={course.courseId} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                {course.courseId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap font-mono text-xs font-semibold text-blue-600 bg-blue-50/50 rounded-md inline-block my-3 px-2 py-1">
                {course.code || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-800">
                {course.name || '-'}
              </td>
              <td className="px-6 py-4 max-w-xs truncate text-gray-500" title={course.description}>
                {course.description || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-center">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {course.maxCapacity ?? '-'} estudiantes
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-center">
                <button
                  type="button"
                  onClick={() => onDelete(course.courseId)}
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