export default function Encabezado({ titulo, subtitulo }) {
  return (
    <header style={{ marginBottom: '20px' }}>
      <h1>{titulo}</h1>
      {subtitulo && <p>{subtitulo}</p>}
    </header>
  );
}