import { Link } from 'react-router-dom';

export default function Menunavegacion() {
  return (
    <nav style={{ display: 'flex', gap: '15px', padding: '10px 0' }}>
      <Link to="/">Dashboard</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/students">Students</Link>
      <Link to="/enrollments">Enrollments</Link>
    </nav>
  );
}