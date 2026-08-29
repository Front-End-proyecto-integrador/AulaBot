import StatCard from '../components/StatCard'

// El Dashboard calcula sus cifras a partir de los datos vivos de la aplicación,
// así que se actualiza cuando se crea, edita o elimina un registro.
function Dashboard({ estudiantes, cursos, matriculas }) {
    const contar = (estado) => matriculas.filter((m) => m.estado === estado).length

    const stats = [
        { etiqueta: 'Estudiantes', valor: estudiantes.length,   color: 'blue' },
        { etiqueta: 'Cursos',      valor: cursos.length,        color: 'green' },
        { etiqueta: 'Matrículas',  valor: matriculas.length,    color: 'purple' },
        { etiqueta: 'Activas',     valor: contar('Activa'),     color: 'green' },
        { etiqueta: 'Completadas', valor: contar('Completada'), color: 'blue' },
        { etiqueta: 'Canceladas',  valor: contar('Cancelada'),  color: 'red' },
    ]

    return (
        <section>
            <h1 className="text-2xl text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">
                Resumen general de AulaBot
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {stats.map((s) => (
                    <StatCard
                        key={s.etiqueta}
                        etiqueta={s.etiqueta}
                        valor={s.valor}
                        color={s.color}
                    />
                ))}
            </div>
        </section>
    )
}

export default Dashboard
