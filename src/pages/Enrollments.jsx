import { useEffect, useState } from 'react';
import { EnrollmentService } from '../services/EnrollmentService';
import EnrollmentTable from '../components/EnrollmentTable';

export default function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    const loadEnrollments = async () => {
      try {
        const data = await EnrollmentService.getAll();
        setEnrollments(data);
      } catch (err) {
        console.error(err);
      }
    };

    loadEnrollments();
  }, []);

  const handleDelete = async (id) => {
    try {
      await EnrollmentService.delete(id);
      setEnrollments((prevEnrollments) => prevEnrollments.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Gestión de Matrículas</h2>
      <EnrollmentTable enrollments={enrollments} onDelete={handleDelete} />
    </div>
  );
}