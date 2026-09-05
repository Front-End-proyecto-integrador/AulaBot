export default function EnrollmentTable({ enrollments, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Estudiante ID</th>
          <th>Curso ID</th>
          <th>Fecha</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {enrollments.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.estudiante_id || item.student_id}</td>
            <td>{item.curso_id || item.course_id}</td>
            <td>{item.fecha || item.date}</td>
            <td>
              <button onClick={() => onDelete(item.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}