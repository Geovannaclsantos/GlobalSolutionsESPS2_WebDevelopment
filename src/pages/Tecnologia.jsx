export default function Tecnologia() {
  const stack = [
    ['Front-End',       'HTML, CSS, JavaScript',    'Estrutura, estilo e interações'],
    ['Web Development', 'React + React Router DOM',  'Interface dinâmica SPA'],
    ['Dados',           'JSON local',                'Regiões e telemetria'],
    ['Lógica',          'Python 3.x',               'Cálculo do IVO e relatórios'],
    ['IoT',             'ESP32 no Wokwi',            'Simulação do terminal'],
    ['Comunicação',     'MQTT',                      'Envio de telemetria'],
    ['Backend IoT',     'FIWARE Orion',              'Gerenciamento de contexto'],
    ['Visualização',    'Cards, gráficos e alertas', 'Dashboard dinâmico'],
  ];

  const ivo = [
    ['🌐 Conectividade', 'Qualidade do sinal (0–3)',  '20%', 'int'],
    ['🏫 Escola',        'Escola presente',           '18%', 'bool'],
    ['🏥 Saúde',         'Posto de saúde presente',   '16%', 'bool'],
    ['🛒 Comércio',      'Qtd de pequenos negócios',  '14%', 'int'],
    ['📍 Distância',     'Km até centro urbano',      '12%', 'float'],
    ['👥 Moradores',     'Total de pessoas',          '12%', 'int'],
    ['💰 Custo',         'Viabilidade de implantação','8%',  'float'],
  ];

  const layers = [
    { n: '01', ico: '🐍', t: 'Lógica & Dados',    d: 'Cálculo do IVO, priorização, leitura/escrita de arquivos e relatórios.', pills: ['Python','JSON/CSV','Funções','Exceções'] },
    { n: '02', ico: '⚛️', t: 'Interface',          d: 'Mapa de oportunidades, ranking IVO, simulador e painel de impacto.',    pills: ['React','React Router','JavaScript','HTML/CSS'] },
    { n: '03', ico: '📡', t: 'Edge & Telemetria',  d: 'Terminal satelital simulado via ESP32: sinal, latência, temperatura.',  pills: ['ESP32','MQTT','FIWARE','Wokwi'] },
  ];

  return (
    <main>
      <section className="sec" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <span className="label">Tecnologia</span>
          <h1 style={{ margin: '.4rem 0 .85rem' }}>Arquitetura da Solução</h1>
          <p style={{ maxWidth: '520px' }}>Python + React + ESP32 + MQTT + FIWARE — cada disciplina contribui com uma camada do sistema.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div style={{ marginBottom: '2rem' }}><span className="label">Camadas</span><h2>Três camadas integradas</h2></div>
          <div className="g3">
            {layers.map(l => (
              <div key={l.n} className="al">
                <div className="al__num">Camada {l.n}</div>
                <div style={{ fontSize: '1.75rem', marginBottom: '.6rem' }}>{l.ico}</div>
                <h3 style={{ marginBottom: '.3rem' }}>{l.t}</h3>
                <p style={{ fontSize: '.82rem', marginBottom: '.75rem' }}>{l.d}</p>
                <div className="pills">{l.pills.map(p => <span key={p} className="pill">{p}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <div style={{ marginBottom: '2rem' }}><span className="label">Stack</span><h2>Tecnologias utilizadas</h2></div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Camada</th><th>Tecnologia</th><th>Uso</th></tr></thead>
              <tbody>
                {stack.map(([c, t, u]) => <tr key={c}><td><strong>{c}</strong></td><td>{t}</td><td>{u}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div style={{ marginBottom: '2rem' }}><span className="label">Algoritmo</span><h2>Como o IVO é calculado</h2></div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Critério</th><th>O que avalia</th><th>Peso</th><th>Tipo</th></tr></thead>
              <tbody>
                {ivo.map(([c, d, p, t]) => (
                  <tr key={c}>
                    <td><strong>{c}</strong></td>
                    <td>{d}</td>
                    <td><span style={{ color: 'var(--green)', fontFamily: 'var(--fh)', fontWeight: 700 }}>{p}</span></td>
                    <td><code style={{ fontSize: '.75rem', background: 'var(--bg3)', padding: '.1rem .4rem', borderRadius: '4px', color: 'var(--dim)', fontFamily: 'monospace' }}>{t}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
