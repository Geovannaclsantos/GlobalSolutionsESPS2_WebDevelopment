import IvoBar from '../components/IvoBar';

const impacts = [
  { ico: '📚', t: 'Escolas rurais',        d: 'Dificuldade de acesso a aulas digitais e plataformas educacionais.', val: 88, lbl: 'sem banda adequada' },
  { ico: '🏥', t: 'Postos de saúde',       d: 'Limitação para teleatendimento e envio de informações clínicas.',    val: 72, lbl: 'postos rurais sem conectividade' },
  { ico: '💼', t: 'Pequenos negócios',     d: 'Dificuldade para pagamentos digitais, vendas e divulgação.',         val: 65, lbl: 'sem presença digital' },
  { ico: '🏛️', t: 'Comunidades afastadas', d: 'Menor acesso a serviços públicos, GOV.BR, INSS e Bolsa Família.',    val: 79, lbl: 'serviços gov já são digitais' },
  { ico: '🌧️', t: 'Clima e emergências',   d: 'Alertas de enchentes e desastres dependem de comunicação digital.',  val: 55, lbl: 'regiões de risco sem alerta' },
  { ico: '🌱', t: 'Produtores rurais',     d: 'Dados de solo, previsão e cotações via NASA e INPE inacessíveis.',   val: 61, lbl: 'sem dados de precisão' },
];

export default function Problema() {
  return (
    <main>
      <section className="sec" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <span className="label">O Problema</span>
          <h1 style={{ margin: '.4rem 0 .85rem' }}>O problema não é<br />apenas conectar.<br />É conectar com propósito.</h1>
          <p style={{ maxWidth: '540px' }}>Muitas regiões ainda possuem acesso limitado ou instável à internet — afetando educação, saúde, serviços públicos e pequenos negócios.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap two">
          <div>
            <span className="label">Contexto</span>
            <h2>A tecnologia existe.<br />Falta decidir onde.</h2>
            <div className="div-line" />
            <p>Starlink e Amazon Kuiper já cobrem o Brasil inteiro. O obstáculo real é que <strong style={{ color: 'var(--white)' }}>sem dados, ninguém sabe onde o investimento gera mais impacto.</strong></p>
            <p style={{ marginTop: '.75rem' }}>O dinheiro vai para onde já tem infraestrutura, não onde mais precisa.</p>
          </div>
          <div className="g2">
            {[
              { n: '4bi+',    l: 'sem internet confiável' },
              { n: '$1 tri',  l: 'economia espacial 2030' },
              { n: '100.000+',l: 'satélites estimados 2030' },
              { n: '4+',      l: 'APIs abertas disponíveis' },
            ].map(s => (
              <div key={s.l} className="sc">
                <div className="sc__v">{s.n}</div>
                <div className="sc__l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <div style={{ marginBottom: '2rem' }}>
            <span className="label">Quem é afetado</span>
            <h2>O impacto da exclusão digital</h2>
          </div>
          <div className="g3">
            {impacts.map(c => (
              <div key={c.t} className="ic">
                <div className="ic__ico">{c.ico}</div>
                <h3 style={{ marginBottom: '.3rem' }}>{c.t}</h3>
                <p style={{ fontSize: '.83rem' }}>{c.d}</p>
                <div style={{ marginTop: '.85rem' }}>
                  <IvoBar value={c.val} />
                  <span style={{ fontSize: '.65rem', color: 'var(--dim)', display: 'block', marginTop: '.3rem', fontFamily: 'var(--fh)' }}>{c.lbl}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <h2>O Sinal Livre resolve isso.</h2>
            <p style={{ marginTop: '.4rem', maxWidth: '380px' }}>Usa dados orbitais para priorizar onde a internet gera mais impacto.</p>
          </div>
          <div style={{ display: 'flex', gap: '.75rem' }}>
            <a href="/solucao" className="btn btn-green">Ver a Solução</a>
            <a href="/tecnologia" className="btn btn-ghost">Tecnologia</a>
          </div>
        </div>
      </section>
    </main>
  );
}
