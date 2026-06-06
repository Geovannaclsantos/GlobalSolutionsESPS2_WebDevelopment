import { Link } from 'react-router-dom';
import IvoBar from './IvoBar';

const statusClass = { Estratégica: 'bg-green', Alta: 'bg-blue', Médio: 'bg-yellow' };

export default function RegionCard({ r }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '.6rem' }}>
        <h3 style={{ fontFamily: 'var(--fh)', fontSize: '.9rem' }}>{r.nome}</h3>
        <span className={`badge ${statusClass[r.status] || 'bg-dim'}`}>{r.status}</span>
      </div>
      <IvoBar value={r.ivo} />
      <p style={{ fontSize: '.75rem', color: 'var(--dim)', marginTop: '.4rem', fontFamily: 'var(--fh)' }}>
        {r.tipo} · {r.pessoas.toLocaleString('pt-BR')} pessoas
      </p>
      <Link
        to={`/dashboard/${r.id}`}
        style={{ display: 'inline-block', marginTop: '.85rem', fontSize: '.75rem', color: 'var(--green)', fontFamily: 'var(--fh)', fontWeight: 600 }}
      >
        Ver detalhes →
      </Link>
    </div>
  );
}
