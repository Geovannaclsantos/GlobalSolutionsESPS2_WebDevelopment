import { useState } from 'react';

const hubs = { escola: 'Escola Conectada', saude: 'Saúde Digital', economia: 'Economia Local', hub: 'Hub Comunitário' };

function calcIvo(custo, pessoas, sinal, alunos, saude) {
  const ivo = Math.min(Math.round(
    ((100 - sinal) / 100) * 22 +
    (alunos > 50 ? 20 : 0) +
    (saude ? 18 : 0) +
    (pessoas / 2000) * 15 +
    (custo < 10000 ? 15 : custo < 25000 ? 8 : 2)
  ), 100);
  const tipo = alunos > 80 ? 'escola' : saude ? 'saude' : pessoas > 300 ? 'hub' : 'economia';
  const cpp = (custo / pessoas).toFixed(2);
  const ben = Math.round(pessoas * (100 - sinal) / 100 * 0.85);
  let cr, cc;
  if (ivo >= 90)      { cr = 'Prioridade Estratégica'; cc = 'var(--green)'; }
  else if (ivo >= 70) { cr = 'Alta Prioridade';        cc = 'var(--blue)'; }
  else if (ivo >= 40) { cr = 'Potencial Médio';        cc = 'var(--yellow)'; }
  else                { cr = 'Baixa Prioridade';       cc = 'var(--dim)'; }
  return { ivo, tipo, cpp, ben, cr, cc };
}

export default function IvoSimulator() {
  const [custo,   setCusto]   = useState(8000);
  const [pessoas, setPessoas] = useState(430);
  const [sinal,   setSinal]   = useState(20);
  const [alunos,  setAlunos]  = useState(120);
  const [saude,   setSaude]   = useState(true);

  const r = calcIvo(custo, pessoas, sinal, alunos, saude);

  return (
    <div className="sim">
      <div>
        <div className="sim-field">
          <label className="sim-label">Custo de implantação (R$)</label>
          <input type="range" min={2000} max={50000} step={500} value={custo} onChange={e => setCusto(+e.target.value)} />
          <span className="sim-val">R$ {custo.toLocaleString('pt-BR')}</span>
        </div>
        <div className="sim-field">
          <label className="sim-label">Moradores na comunidade</label>
          <input type="range" min={50} max={2000} step={10} value={pessoas} onChange={e => setPessoas(+e.target.value)} />
          <span className="sim-val">{pessoas.toLocaleString('pt-BR')}</span>
        </div>
        <div className="sim-field">
          <label className="sim-label">Qualidade atual da internet (%)</label>
          <input type="range" min={0} max={100} value={sinal} onChange={e => setSinal(+e.target.value)} />
          <span className="sim-val">{sinal}%</span>
        </div>
        <div className="sim-field">
          <label className="sim-label">Quantidade de alunos</label>
          <input type="range" min={0} max={500} step={10} value={alunos} onChange={e => setAlunos(+e.target.value)} />
          <span className="sim-val">{alunos}</span>
        </div>
        <div className="sim-field">
          <label className="sim-label">Possui posto de saúde?</label>
          <select className="sim-select" value={saude ? '1' : '0'} onChange={e => setSaude(e.target.value === '1')}>
            <option value="1">Sim</option>
            <option value="0">Não</option>
          </select>
        </div>
      </div>

      <div className="sim-out">
        <div className="sim-out__lbl">Resultado — IVO estimado</div>
        <div className="sim-out__txt">
          IVO calculado:{' '}
          <strong style={{ color: r.cc, fontFamily: 'var(--fh)', fontSize: '1.2rem' }}>{r.ivo}%</strong>
          . Recomendação:{' '}
          <strong style={{ color: 'var(--white)' }}>{hubs[r.tipo]}</strong>.
        </div>
        <div className="sim-metrics">
          {[
            ['IVO',                  <span style={{ color: r.cc }}>{r.ivo}%</span>],
            ['Classificação',        <span style={{ color: r.cc }}>{r.cr}</span>],
            ['Tipo recomendado',     hubs[r.tipo]],
            ['Pessoas beneficiadas', r.ben.toLocaleString('pt-BR')],
            ['Custo por pessoa',     `R$ ${r.cpp}`],
          ].map(([l, v]) => (
            <div key={l} className="sim-metric">
              <span className="sim-metric-l">{l}</span>
              <span className="sim-metric-v">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
