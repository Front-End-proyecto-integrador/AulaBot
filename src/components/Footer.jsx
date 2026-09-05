export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-4 px-6 text-xs text-gray-500">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© 2026 Aulabot — Sistema de Gestión Académica</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-gray-700 transition-colors">
            Soporte
          </a>
          <a href="#" className="hover:text-gray-700 transition-colors">
            Privacidad
          </a>
          <a href="#" className="hover:text-gray-700 transition-colors">
            Términos
          </a>
        </div>
      </div>
    </footer>
  );
}