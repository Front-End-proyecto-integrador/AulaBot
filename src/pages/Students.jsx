import { useEffect, useState } from 'react';
import { studentService } from '../Services/StudentService';
import StudentTable from '../components/StudentTable';
import AddStudentModal from '../components/AddStudentModal';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const data = await studentService.getAll();
        setStudents(data);
      } catch (err) {
        console.error('Error al cargar estudiantes:', err);
      }
    };

    loadStudents();
  }, []);

  const handleDelete = async (id) => {
    if (!id) {
      console.error('El ID del estudiante es indefinido');
      return;
    }

    try {
      await studentService.delete(id);
      setStudents((prev) => prev.filter((student) => student.studentId !== id));
    } catch (err) {
      console.error('Error al eliminar:', err);
    }
  };

  const handleStudentAdded = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 mb-6 border-b border-gray-200 gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Gestión de Estudiantes
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Administra la información de los estudiantes registrados en el sistema.
          </p>
        </div>

        <div className="flex shrink-0">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-x-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200"
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
            Agregar estudiante
          </button>
        </div>
      </div>

      {/* Tabla */}
      <StudentTable students={students} onDelete={handleDelete} />

      {/* Modal Reusable */}
      <AddStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onStudentAdded={handleStudentAdded}
      />
    </div>
  );
}