import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Courses from '../pages/Courses';
import Students from '../pages/Students';
import Enrollments from '../pages/Enrollments';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/students" element={<Students />} />
      <Route path="/enrollments" element={<Enrollments />} />
    </Routes>
  );
}