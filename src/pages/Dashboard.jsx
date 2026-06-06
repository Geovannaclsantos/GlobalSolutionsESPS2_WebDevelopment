import { useState } from 'react';
import { Link } from 'react-router-dom';
import regioes from '../data/regioes.json';
import telemetria from '../data/telemetria.json';
import IvoBar from '../components/IvoBar';
import TelemetryCard from '../components/TelemetryCard';
import IvoSimulator from '../components/IvoSimulator';

const statusClass = { Estratégica: 'bg-green', Alta: 'bg-blue', Médio: 'bg-yellow' };
const filters = ['Todos', 'Estratégica', 'Alta', 'Médio'];

const alerts = [
  { tipo: 'warn', ico: '⚠️', t: 'Latência acima do ideal', d: 'Hub Comunitário Vila Horizonte. Verificar estabilidade do link e reposicionar terminal.' },
  { tipo: 'crit', ico: '🔋', t: 'Energia baixa no nó',     d: 'Sítio Primavera — bateria em 22%. Verificar painel solar.' },
  { tipo: 'ok',   ico: '✅', t: 'Nova Esperança estável',  d: 'Todos os parâmetros dentro do esperado. Sinal 82%, latência 118ms.' },
];

export default function Dashboard() {
  const [filter, setFilter] = useState('Todos');
  const [search, setSearch] = useState('');

  const filtered = regioes
    .filter(r => filter === 'Todos' || r.status === filter)
    .filter(r => r.nome.toLowerCase().includes(search.toLowerCase()));

  const totalPessoas = regioes.reduce((a, r) => a + r.pessoas, 0);

  return (
    <main>
      <section className="sec" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <span className="label">Central</span>
          <h1 style={{ margin: '.4rem 0 .85rem' }}>Central SINAL LIVRE</h1>
          <p style={{ maxWidth: '520px' }}>Visualize regiões, telemetria, alertas e simule o IVO de uma nova comunidade.</p>
        </div>
      </section>

      {/* STATS */}
      <section className="sec">
        <div className="wrap">
          <div className="dash-stats">
            {[
              { v: regioes.length, l: 'Regiões cadastradas', c: 'var(--white)' },
              { v: '91%',          l: 'Maior IVO',           c: 'var(--green)' },
              { v: totalPessoas.toLocaleString('pt-BR'), l: 'Pessoas impactadas', c: 'var(--white)' },
              { v: '5',            l: 'Pontos monitorados',  c: 'var(--white)' },
              { v: '2',            l: 'Alertas ativos',      c: 'var(--yellow)' },
            ].map((s, i) => (
              <div key={i} className="dstat">
                <div className="dstat-v" style={{ color: s.c }}>{s.v}</div>
                <div className="dstat-l">{s.l}</div>
              </div>
            ))}
          </div>

          {/* RANKING */}
          <div style={{ marginBottom: '2rem' }}><span className="label">Ranking</span><h2>Prioridade de implantação</h2></div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
            <div className="filter-bar" style={{ margin: 0 }}>
              {filters.map(f => (
                <button key={f} className={`filter-btn${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
            <input
              type="text"
              className="search-input"
              placeholder="Buscar região..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr><th>#</th><th>Região</th><th>IVO</th><th>Tipo recomendado</th><th>Pessoas</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={r.id}>
                    <td><strong style={{ color: i === 0 ? 'var(--green)' : i === 1 ? 'var(--blue)' : 'var(--dim)', fontFamily: 'var(--fh)' }}>{i + 1}º</strong></td>
                    <td><strong>{r.nome}</strong></td>
                    <td>
                      <span style={{ color: r.ivo >= 90 ? 'var(--green)' : r.ivo >= 70 ? 'var(--blue)' : 'var(--yellow)', fontFamily: 'var(--fh)', fontWeight: 700 }}>{r.ivo}%</span>
                    </td>
                    <td>{r.tipo}</td>
                    <td>{r.pessoas.toLocaleString('pt-BR')}</td>
                    <td><span className={`badge ${statusClass[r.status] || 'bg-dim'}`}>{r.status}</span></td>
                    <td><Link to={`/dashboard/${r.id}`} style={{ fontSize: '.75rem', color: 'var(--green)', fontFamily: 'var(--fh)', fontWeight: 600 }}>Detalhes →</Link></td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--dim)', padding: '2rem' }}>Nenhuma região encontrada.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TELEMETRIA + ALERTAS */}
      <section className="sec sec-alt">
        <div className="wrap two">
          <div>
            <div style={{ marginBottom: '1.5rem' }}><span className="label">Telemetria IoT</span><h2>Nós ativos</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {telemetria.map(t => <TelemetryCard key={t.id} t={t} />)}
            </div>
          </div>
          <div>
            <div style={{ marginBottom: '1.5rem' }}><span className="label">Alertas</span><h2>Anomalias detectadas</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
              {alerts.map(a => (
                <div key={a.t} className={`alert-card ${a.tipo}`}>
                  <span className="alert-icon">{a.ico}</span>
                  <div>
                    <h3>{a.t}</h3>
                    <p style={{ fontSize: '.8rem' }}>{a.d}</p>
                    <span className={`badge ${a.tipo === 'warn' ? 'bg-yellow' : a.tipo === 'crit' ? 'bg-red' : 'bg-green'}`} style={{ marginTop: '.5rem', display: 'inline-block' }}>
                      {a.tipo === 'warn' ? 'Atenção' : a.tipo === 'crit' ? 'Crítico' : 'Normal'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SIMULATOR */}
      <section className="sec">
        <div className="wrap">
          <div style={{ marginBottom: '2rem' }}>
            <span className="label">Simulador</span>
            <h2>Calcular IVO de nova região</h2>
            <p style={{ marginTop: '.3rem' }}>Preencha os dados e veja a prioridade estimada em tempo real.</p>
          </div>
          <IvoSimulator />
        </div>
      </section>
    </main>
  );
}
