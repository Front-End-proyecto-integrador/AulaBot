export default function StatCard({ title, value, color = '#2563eb' }) {
  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '20px', borderLeft: `5px solid ${color}`, backgroundColor: '#fff' }}>
      <h3 style={{ margin: 0, fontSize: '14px', color: '#6b7280' }}>{title}</h3>
      <p style={{ margin: '10px 0 0 0', fontSize: '24px', fontWeight: 'bold' }}>{value}</p>
    </div>
  );
}
