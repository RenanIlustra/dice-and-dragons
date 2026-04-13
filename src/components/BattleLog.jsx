import React, { useEffect, useRef } from 'react';

function BattleLog({ entries }) {
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [entries]);

  return (
    <div className="card-fantasy p-4">
      <h3 className="text-lg font-display font-bold text-gold mb-3">Diário de Batalha</h3>

      <div
        ref={logRef}
        className="max-h-48 overflow-y-auto space-y-1 scrollbar-thin"
        style={{ scrollbarWidth: 'thin', scrollbarColor: 'hsl(var(--gold-dark)) hsl(var(--bg-secondary))' }}
      >
        {entries.length === 0 ? (
          <p className="text-small text-text-secondary text-center py-4">
            A batalha começa agora...
          </p>
        ) : (
          entries.map((entry, index) => (
            <div key={`log-${index}-${entry.timestamp}`} className={`battle-log-entry ${entry.type}`}>
              {entry.text}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default BattleLog;
