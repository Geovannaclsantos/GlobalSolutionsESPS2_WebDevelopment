const benefits = [
  { ico: '📚', t: 'Educação',   d: 'Acesso a plataformas, aulas online e certificações.',      li: ['Google Classroom, Khan Academy','Aulas com especialistas remotos','Cursos e certificações gratuitas'] },
  { ico: '🏥', t: 'Saúde',     d: 'Teleconsultas, prontuários digitais e monitoramento remoto.',li: ['Consultas com especialistas','Envio de exames e resultados','Alertas epidemiológicos'] },
  { ico: '💼', t: 'Economia',  d: 'PIX, e-commerce e acesso a mercados para produtores.',       li: ['Pagamentos digitais','Venda em marketplaces','Cotações em tempo real'] },
  { ico: '🏛️', t: 'Cidadania', d: 'GOV.BR, INSS, Bolsa Família sem deslocamento.',             li: ['Emissão de documentos online','Cadastros em programas sociais','IR e serviços tributários'] },
  { ico: '🌱', t: 'Agricultura',d: 'Dados de solo, previsão e cotações via NASA e INPE.',      li: ['Monitoramento de chuva e solo','Alertas de pragas e geadas','Preços CEPEA/CONAB'] },
  { ico: '🛡️', t: 'Segurança', d: 'Alertas do CEMADEN e acionamento de emergências.',          li: ['Rotas de evacuação em tempo real','Chamadas de emergência VoIP','Registro digital de ocorrências'] },
];

const ods = [
  { n: 10, l: 'Redução das desigualdades',     c: 'var(--green)' },
  { n: 9,  l: 'Infraestrutura e inovação',     c: 'var(--blue)' },
  { n: 11, l: 'Comunidades sustentáveis',      c: 'var(--yellow)' },
  { n: 2,  l: 'Agricultura sustentável',       c: '#6ee7b7' },
  { n: 13, l: 'Ação climática',               c: 'var(--red)' },
];

const team = [
  { i: 'A', name: 'Integrante 1', rm: 'RM: 000000' },
  { i: 'B', name: 'Integrante 2', rm: 'RM: 000000' },
  { i: 'C', name: 'Integrante 3', rm: 'RM: 000000' },
  { i: 'D', name: 'Integrante 4', rm: 'RM: 000000' },
];

export default function Impacto() {
  return (
    <main>
      <section className="sec" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <span className="label">Impacto</span>
          <h1 style={{ margin: '.4rem 0 .85rem' }}>Impacto mensurável</h1>
          <p style={{ maxWidth: '540px' }}>O Sinal Livre acompanha o antes e depois da conectividade — provando que a conexão gera valor real.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div style={{ marginBottom: '2rem' }}><span className="label">Antes e depois</span><h2>O que muda com a conexão</h2></div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Indicador</th><th>Antes</th><th>Depois (simulado)</th></tr></thead>
              <tbody>
                {[
                  ['Alunos com acesso digital',     '80',   '430'],
                  ['Pequenos negócios conectados',  '5',    '32'],
                  ['Atendimentos digitais/mês',     '0',    '120'],
                  ['Estabilidade média do sinal',   '35%',  '82%'],
                  ['Custo por pessoa beneficiada',  '—',    'R$ 18,60'],
                ].map(([l, a, d]) => (
                  <tr key={l}>
                    <td><strong>{l}</strong></td>
                    <td>{a}</td>
                    <td style={{ color: 'var(--green)', fontFamily: 'var(--fh)', fontWeight: 600 }}>{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <div style={{ marginBottom: '2rem' }}><span className="label">Por área</span><h2>Impacto por setor</h2></div>
          <div className="g3">
            {benefits.map(b => (
              <div key={b.t} className="bc">
                <div style={{ fontSize: '1.5rem', marginBottom: '.75rem' }}>{b.ico}</div>
                <h3 style={{ marginBottom: '.3rem' }}>{b.t}</h3>
                <p style={{ fontSize: '.83rem' }}>{b.d}</p>
                <ul style={{ marginTop: '.7rem', display: 'flex', flexDirection: 'column', gap: '.3rem' }}>
                  {b.li.map(l => <li key={l} style={{ fontSize: '.78rem', color: 'var(--dim)', fontFamily: 'var(--fb)' }}>✓ {l}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}><span className="label">ODS da ONU</span><h2>Objetivos impactados</h2></div>
          <div className="ods-grid">
            {ods.map(o => (
              <div key={o.n} className="ods-card" style={{ borderTop: `2px solid ${o.c}` }}>
                <div className="ods-n" style={{ color: o.c }}>{o.n}</div>
                <p style={{ fontSize: '.72rem' }}>{o.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <span className="label">Equipe</span>
            <h2>Quem construiu</h2>
            <p style={{ marginTop: '.3rem' }}>FIAP · Engenharia de Software · 1º Ano · Turma 1ES</p>
          </div>
          <div className="team-grid">
            {team.map(t => (
              <div key={t.i} className="team-card">
                <div className="team-av">{t.i}</div>
                <h3>{t.name}</h3>
                <p>{t.rm}</p>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '.72rem', color: 'var(--dim)', fontFamily: 'var(--fh)' }}>
            Global Solution 2026 · Indústria Espacial — O Código que Move o Universo
          </p>
        </div>
      </section>
    </main>
  );
}
