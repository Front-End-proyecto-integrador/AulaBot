import { useEffect, useState } from 'react';
import { CourseService } from '../Services/CourseService';
import { studentService } from '../Services/StudentService';
import { EnrollmentService } from '../services/EnrollmentService';
import StatCard from '../components/StatCard';

function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    enrollments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [studentsData, coursesData, enrollmentsData] = await Promise.all([
          studentService.getAll(),
          CourseService.getAll(),
          EnrollmentService.getAll(),
        ]);

        setStats({
          students: studentsData ? studentsData.length : 0,
          courses: coursesData ? coursesData.length : 0,
          enrollments: enrollmentsData ? enrollmentsData.length : 0,
        });
      } catch (error) {
        console.error('Error al obtener datos:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return <div className="p-8 text-black">Cargando...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold !text-red-600 mb-2">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-black bg-black p-4 rounded-lg">
        <StatCard title="Students" total={stats.students} />
        <StatCard title="Courses" total={stats.courses} />
        <StatCard title="Enrollments" total={stats.enrollments} />
      </div>
    </div>
  );
}

export default Dashboard;
