import NavMenu from '../components/NavMenu'

function MainLayout({ children, activo, onCambiar }) {
    return (
        <div className="main-layout flex min-h-screen">
            {/* Sidebar */}
            <aside className="bg-blue-950 p-4 w-56 shrink-0 flex flex-col">
                <h2 className="text-white text-sm font-semibold leading-snug mb-6">
                    AulaBot
                </h2>

                <NavMenu activo={activo} onCambiar={onCambiar} />
            </aside>

            {/* Área de contenido */}
            <div className="flex-1 flex flex-col bg-gray-50 min-w-0">
                <header className="bg-white border-b border-gray-200 px-6 py-3">
                    <span className="text-sm text-gray-700">
                        AulaBot
                    </span>
                </header>

                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    )
}

export default MainLayout
