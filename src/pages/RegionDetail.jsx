import { useParams, Link } from 'react-router-dom';
import regioes from '../data/regioes.json';
import IvoBar from '../components/IvoBar';

const statusClass = { Estratégica: 'bg-green', Alta: 'bg-blue', Médio: 'bg-yellow' };
const scaleColor = v => v >= 90 ? 'var(--green)' : v >= 70 ? 'var(--blue)' : v >= 40 ? 'var(--yellow)' : 'var(--dim)';

export default function RegionDetail() {
  const { id } = useParams();
  const r = regioes.find(x => x.id === +id);

  if (!r) return (
    <main className="sec">
      <div className="wrap">
        <h2>Região não encontrada.</h2>
        <Link to="/dashboard" className="btn btn-ghost" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>← Voltar ao Dashboard</Link>
      </div>
    </main>
  );

  return (
    <main>
      <section className="sec" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <Link to="/dashboard" style={{ fontFamily: 'var(--fh)', fontSize: '.78rem', color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: '.3rem', marginBottom: '1.5rem' }}>
            ← Voltar ao Dashboard
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '.75rem' }}>
            <h1>{r.nome}</h1>
            <span className={`badge ${statusClass[r.status] || 'bg-dim'}`}>{r.status}</span>
          </div>
          <p>{r.tipo} · {r.pessoas.toLocaleString('pt-BR')} pessoas beneficiadas</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap two">
          <div>
            <span className="label">IVO</span>
            <h2 style={{ marginBottom: '1rem' }}>Índice de Valor Orbital</h2>
            <div style={{ marginBottom: '1.5rem' }}>
              <IvoBar value={r.ivo} />
              <p style={{ marginTop: '.5rem', fontSize: '.78rem', fontFamily: 'var(--fh)', color: scaleColor(r.ivo) }}>
                {r.ivo >= 90 ? 'Prioridade Estratégica' : r.ivo >= 70 ? 'Alta Prioridade' : r.ivo >= 40 ? 'Potencial Médio' : 'Baixa Prioridade'}
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.45rem' }}>
              {[
                ['Tipo recomendado',    r.tipo],
                ['Moradores',          r.moradores.toLocaleString('pt-BR')],
                ['Alunos',             r.alunos],
                ['Posto de saúde',     r.saude ? '✓ Sim' : '✗ Não'],
                ['Pequenos negócios',  r.negocios],
                ['Distância urbana',   `${r.distancia} km`],
                ['Custo estimado',     `R$ ${r.custo.toLocaleString('pt-BR')}`],
                ['Custo por pessoa',   `R$ ${(r.custo / r.pessoas).toFixed(2)}`],
                ['Sinal atual',        `${r.sinal_atual}%`],
              ].map(([l, v]) => (
                <div key={l} className="detail-row">
                  <span>{l}</span>
                  <span style={{ color: String(v).includes('✓') ? 'var(--green)' : String(v).includes('✗') ? 'var(--red)' : 'var(--white)' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="label">Impacto estimado</span>
            <h2 style={{ marginBottom: '1.25rem' }}>Antes e depois</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Indicador</th><th>Antes</th><th>Depois</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>Sinal</strong></td>
                    <td>{r.sinal_atual}%</td>
                    <td style={{ color: 'var(--green)', fontFamily: 'var(--fh)', fontWeight: 600 }}>~82%</td>
                  </tr>
                  <tr>
                    <td><strong>Alunos conectados</strong></td>
                    <td>~{Math.round(r.alunos * .15)}</td>
                    <td style={{ color: 'var(--green)', fontFamily: 'var(--fh)', fontWeight: 600 }}>{r.alunos}</td>
                  </tr>
                  <tr>
                    <td><strong>Negócios digitais</strong></td>
                    <td>~{Math.round(r.negocios * .1)}</td>
                    <td style={{ color: 'var(--green)', fontFamily: 'var(--fh)', fontWeight: 600 }}>{r.negocios}</td>
                  </tr>
                  <tr>
                    <td><strong>Atendimentos/mês</strong></td>
                    <td>0</td>
                    <td style={{ color: 'var(--green)', fontFamily: 'var(--fh)', fontWeight: 600 }}>{r.saude ? `~${r.moradores * 2}/mês` : '—'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
