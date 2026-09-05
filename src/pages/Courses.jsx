import { useEffect, useState } from 'react';
import { courseService } from '../Services/CourseService';
import CourseTable from '../components/CourseTable';
import AddCourseModal from '../components/AddCourseModal';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await courseService.getAll();
        setCourses(data);
      } catch (err) {
        console.error('Error al cargar cursos:', err);
      }
    };

    loadCourses();
  }, []);

  const handleDelete = async (id) => {
    if (!id) return;

    try {
      await courseService.delete(id);
      setCourses((prev) => prev.filter((course) => course.courseId !== id));
    } catch (err) {
      console.error('Error al eliminar curso:', err);
    }
  };

  const handleCourseAdded = (newCourse) => {
    setCourses((prev) => [...prev, newCourse]);
  };

  return (
    <div>
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 mb-6 border-b border-gray-200 gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Gestión de Cursos
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Crea y administra los cursos disponibles e itinerarios del sistema.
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
            Agregar curso
          </button>
        </div>
      </div>

      {/* Tabla de cursos */}
      <CourseTable courses={courses} onDelete={handleDelete} />

      {/* Modal */}
      <AddCourseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCourseAdded={handleCourseAdded}
      />
    </div>
  );
}