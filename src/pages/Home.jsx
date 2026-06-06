import { Link } from 'react-router-dom';
import IvoBar from '../components/IvoBar';
import regioes from '../data/regioes.json';

const top3 = regioes.slice(0, 3);
const statusClass = { Estratégica: 'bg-green', Alta: 'bg-blue', Médio: 'bg-yellow' };

const stats = [
  { n: '4bi+',  l: 'pessoas sem internet' },
  { n: '$630bi',l: 'economia espacial 2023' },
  { n: '6.000+',l: 'satélites em órbita' },
  { n: '5',     l: 'ODS impactados' },
];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="sec" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '.4rem', fontFamily: 'var(--fh)', fontSize: '.7rem', fontWeight: 500, color: 'var(--muted)', border: '1px solid var(--border)', padding: '.28rem .75rem', borderRadius: '99px', marginBottom: '1.25rem' }}>
              GS 2026 · <span style={{ color: 'var(--green)' }}>ODS 10</span> · Indústria Espacial
            </div>
            <h1 style={{ marginBottom: '1rem' }}>SINAL LIVRE</h1>
            <p style={{ maxWidth: '420px', marginBottom: '.75rem' }}>
              Inteligência orbital para inclusão digital mensurável. Prioriza, monitora e mede o impacto da conectividade via satélite.
            </p>
            <p style={{ maxWidth: '420px', fontFamily: 'var(--fh)', fontSize: '.82rem', color: 'var(--green)', marginBottom: '2rem' }}>
              Conectar é só o começo. Medir o impacto é a inovação.
            </p>
            <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
              <Link to="/solucao" className="btn btn-green">Conheça a Solução</Link>
              <Link to="/dashboard" className="btn btn-ghost">Ver Dashboard</Link>
            </div>
          </div>

          {/* IVO PANEL */}
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '14px', overflow: 'hidden' }}>
            <div style={{ padding: '.85rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'var(--fh)', fontSize: '.82rem', fontWeight: 600 }}>Índice de Valor Orbital — IVO</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '.35rem', fontFamily: 'var(--fh)', fontSize: '.68rem', color: 'var(--green)' }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
                Ao vivo
              </span>
            </div>
            <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
              {top3.map(r => (
                <div key={r.id}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '.45rem' }}>
                    <span style={{ fontFamily: 'var(--fh)', fontSize: '.88rem', fontWeight: 600 }}>{r.nome}</span>
                    <span className={`badge ${statusClass[r.status]}`}>{r.status}</span>
                  </div>
                  <IvoBar value={r.ivo} />
                  <span style={{ fontSize: '.7rem', color: 'var(--dim)', fontFamily: 'var(--fh)', display: 'block', marginTop: '.3rem' }}>
                    {r.tipo} · {r.pessoas} pessoas
                  </span>
                </div>
              ))}
            </div>
            <div style={{ padding: '.7rem 1.25rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--fh)', fontSize: '.68rem', color: 'var(--dim)' }}>
              <span>6 regiões monitoradas</span>
              <span>Global Solution 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
            {stats.map((s, i) => (
              <div key={i} style={{ padding: '2rem 1.5rem', textAlign: 'center', borderRight: i < 3 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ fontFamily: 'var(--fh)', fontSize: 'clamp(1.5rem,2.5vw,2rem)', fontWeight: 700, color: 'var(--white)', lineHeight: 1, marginBottom: '.4rem' }}>{s.n}</div>
                <div style={{ fontSize: '.7rem', color: 'var(--dim)', fontFamily: 'var(--fh)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="sec">
        <div className="wrap">
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="label">O que é</span>
            <h2>Prioriza. Monitora. Mede.</h2>
          </div>
          <div className="g3">
            {[
              { ico: '🗺️', t: 'Prioriza regiões', d: 'Identifica onde a conexão via satélite gera maior impacto com o algoritmo IVO.' },
              { ico: '📡', t: 'Monitora o sinal', d: 'Acompanha qualidade, latência, energia e estabilidade do terminal via ESP32.' },
              { ico: '📊', t: 'Mede o impacto',   d: 'Mostra o antes e depois da conectividade com indicadores reais e mensuráveis.' },
            ].map(c => (
              <div key={c.t} className="card">
                <div style={{ fontSize: '1.5rem', marginBottom: '.75rem' }}>{c.ico}</div>
                <h3 style={{ marginBottom: '.3rem' }}>{c.t}</h3>
                <p style={{ fontSize: '.83rem' }}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec-alt" style={{ padding: '4rem 0' }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <h2>O espaço já tem os dados.</h2>
            <p style={{ marginTop: '.4rem', maxWidth: '380px' }}>Satélites cobrem o planeta. Falta um sistema que decida onde o sinal chega primeiro.</p>
          </div>
          <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
            <Link to="/solucao" className="btn btn-green">Ver Solução</Link>
            <Link to="/dashboard" className="btn btn-ghost">Dashboard</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
