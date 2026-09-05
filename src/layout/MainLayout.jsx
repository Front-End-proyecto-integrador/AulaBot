import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-gray-800">
      <Header />
      
      <div className="flex flex-1">
        {/* El Sidebar contiene la barra lateral completa */}
        <Sidebar />

        {/* ÁREA PRINCIPAL */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
              Panel de Administración
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Bienvenido al sistema de gestión académica.
            </p>
          </div>

          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}