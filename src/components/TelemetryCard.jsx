const alertClass = { Estável: 'bg-green', Atenção: 'bg-yellow', Crítico: 'bg-red' };

function valClass(key, val) {
  if (key === 'sinal')       return val >= 70 ? 'ok' : val >= 45 ? 'warn' : 'crit';
  if (key === 'latencia')    return val <= 150 ? 'ok' : val <= 250 ? 'warn' : 'crit';
  if (key === 'temperatura') return val <= 35 ? 'ok' : val <= 42 ? 'warn' : 'crit';
  if (key === 'energia')     return val >= 40 ? 'ok' : val >= 20 ? 'warn' : 'crit';
  return '';
}

export default function TelemetryCard({ t }) {
  return (
    <div className="tele-card">
      <div className="tele-card__head">
        <span className="tele-card__name">{t.regiao}</span>
        <span className={`badge ${alertClass[t.status] || 'bg-dim'}`}>{t.status}</span>
      </div>
      <div className="tele-metrics">
        <div className="tele-metric">
          <div className="tele-metric__l">Sinal</div>
          <div className={`tele-metric__v ${valClass('sinal', t.sinal)}`}>{t.sinal}%</div>
        </div>
        <div className="tele-metric">
          <div className="tele-metric__l">Latência</div>
          <div className={`tele-metric__v ${valClass('latencia', t.latencia)}`}>{t.latencia} ms</div>
        </div>
        <div className="tele-metric">
          <div className="tele-metric__l">Temperatura</div>
          <div className={`tele-metric__v ${valClass('temperatura', t.temperatura)}`}>{t.temperatura} °C</div>
        </div>
        <div className="tele-metric">
          <div className="tele-metric__l">Energia</div>
          <div className={`tele-metric__v ${valClass('energia', t.energia)}`}>{t.energia}%</div>
        </div>
      </div>
      {t.alerta && (
        <p style={{ marginTop: '.85rem', fontSize: '.78rem', color: 'var(--yellow)', fontFamily: 'var(--fh)' }}>
          ⚠️ {t.alerta}
        </p>
      )}
    </div>
  );
}
