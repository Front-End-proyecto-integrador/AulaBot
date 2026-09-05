import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Students', path: '/students' },
    { name: 'Enrollments', path: '/enrollments' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-full p-4 flex flex-col shrink-0">
      {/* Logo Aulabot alineado */}
      <div className="mb-8 px-3 py-2 flex items-center gap-2">
        <span className="text-2xl font-black tracking-tight text-blue-600">
          Aula<span className="text-gray-900">bot</span>
        </span>
        <span className="h-2 w-2 rounded-full bg-blue-600"></span>
      </div>

      {/* Menú de navegación */}
      <nav className="space-y-1">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-150 ${
                isActive
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}