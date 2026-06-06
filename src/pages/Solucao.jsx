import IvoBar from '../components/IvoBar';
import TelemetryCard from '../components/TelemetryCard';
import telemetria from '../data/telemetria.json';

const tipos = [
  { ico: '🏫', t: 'Escola Conectada',  d: 'Quando há muitos alunos na região' },
  { ico: '🏥', t: 'Saúde Digital',     d: 'Quando há posto de saúde ativo' },
  { ico: '🛒', t: 'Economia Local',    d: 'Quando há muitos pequenos negócios' },
  { ico: '🏘️', t: 'Hub Comunitário',   d: 'Quando a região é mista' },
];

const scale = [
  { range: '0–39',   label: 'Baixa',      color: 'var(--dim)' },
  { range: '40–69',  label: 'Médio',      color: 'var(--yellow)' },
  { range: '70–89',  label: 'Alta',       color: 'var(--blue)' },
  { range: '90–100', label: 'Estratégica',color: 'var(--green)' },
];

export default function Solucao() {
  return (
    <main>
      <section className="sec" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <span className="label">Como funciona</span>
          <h1 style={{ margin: '.4rem 0 .85rem' }}>Como o Sinal Livre<br />funciona</h1>
          <p style={{ maxWidth: '520px' }}>Uma plataforma que prioriza, monitora e mede o impacto da conectividade via satélite em três etapas.</p>
        </div>
      </section>

      {/* ETAPA 1 */}
      <section className="sec">
        <div className="wrap">
          <span className="label">Etapa 1</span>
          <h2 style={{ marginBottom: '2rem' }}>Diagnosticar</h2>
          <div className="two">
            <div>
              <p>O sistema recebe dados da região para calcular o potencial de impacto da conectividade.</p>
              <div className="steps" style={{ marginTop: '2rem' }}>
                {['Quantidade de moradores', 'Qualidade da conexão atual', 'Presença de escola e posto de saúde', 'Pequenos negócios e distância urbana', 'Custo estimado de implantação'].map((s, i) => (
                  <div key={i} className="step">
                    <div className="step-dot">→</div>
                    <div><h3 style={{ paddingTop: '.3rem' }}>{s}</h3></div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
              <div style={{ fontFamily: 'var(--fh)', fontSize: '.62rem', fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: '1rem' }}>Dados de entrada</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                {[['Moradores','430'],['Internet atual','Instável'],['Escola','✓ Sim'],['Posto de saúde','✓ Sim'],['Negócios locais','12'],['Distância urbana','48 km'],['Custo estimado','R$ 8.000']].map(([l, v]) => (
                  <div key={l} className="detail-row">
                    <span>{l}</span>
                    <span style={{ color: v.includes('✓') ? 'var(--green)' : v === 'Instável' ? 'var(--red)' : 'var(--white)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ETAPA 2 */}
      <section className="sec sec-alt">
        <div className="wrap">
          <span className="label">Etapa 2</span>
          <h2 style={{ marginBottom: '2rem' }}>Priorizar — o IVO</h2>
          <div className="two">
            <div>
              <p>O sistema calcula o <strong style={{ color: 'var(--white)' }}>IVO — Índice de Valor Orbital</strong>. Quanto maior, maior a prioridade de implantação.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem', marginTop: '1.25rem' }}>
                {tipos.map(t => (
                  <div key={t.t} style={{ display: 'flex', alignItems: 'center', gap: '.75rem', padding: '.75rem 1rem', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '8px' }}>
                    <span>{t.ico}</span>
                    <div>
                      <strong style={{ fontFamily: 'var(--fh)', fontSize: '.85rem', color: 'var(--white)' }}>{t.t}</strong>
                      <p style={{ fontSize: '.78rem', margin: 0 }}>{t.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ background: 'var(--bg2)', border: '1px solid rgba(0,229,160,.25)', borderRadius: '12px', padding: '1.4rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '.75rem' }}>
                  <span style={{ fontFamily: 'var(--fh)', fontSize: '.95rem', fontWeight: 600 }}>Nova Esperança</span>
                  <span className="badge bg-green">Estratégica</span>
                </div>
                <IvoBar value={91} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '.3rem', marginTop: '.65rem' }}>
                  {[['🏫','Escola Conectada'],['👥','430 pessoas beneficiadas'],['💰','R$ 18,60 por pessoa'],['📍','48 km do centro urbano']].map(([ico, txt]) => (
                    <span key={txt} style={{ fontSize: '.75rem', color: 'var(--muted)', fontFamily: 'var(--fh)', display: 'flex', gap: '.4rem' }}>
                      {ico} <strong style={{ color: 'var(--white)' }}>{txt}</strong>
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '.75rem', marginTop: '1.25rem' }}>
                {scale.map(s => (
                  <div key={s.range} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
                    <div style={{ fontFamily: 'var(--fh)', fontSize: '1.1rem', fontWeight: 700, lineHeight: 1, marginBottom: '.3rem', color: s.color }}>{s.range}</div>
                    <div style={{ fontSize: '.65rem', color: 'var(--dim)', fontFamily: 'var(--fh)' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ETAPA 3 */}
      <section className="sec">
        <div className="wrap">
          <span className="label">Etapa 3</span>
          <h2 style={{ marginBottom: '2rem' }}>Monitorar</h2>
          <div className="two">
            <div>
              <p>O Nó SINAL LIVRE — simulado via ESP32 no Wokwi — monitora o terminal satelital e envia dados via MQTT para o painel em tempo real.</p>
              <p style={{ marginTop: '.75rem' }}>Alertas automáticos são disparados quando detecta anomalias: latência alta, queda de sinal, superaquecimento ou bateria crítica.</p>
            </div>
            <TelemetryCard t={telemetria[0]} />
          </div>
        </div>
      </section>
    </main>
  );
}
