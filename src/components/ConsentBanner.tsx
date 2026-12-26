import React, { useEffect, useState } from 'react';

const CONSENT_KEY = 'jardinseguro_consent_v1';

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) setVisible(true);
    } catch {
      // Ignore storage errors
    }

    function openPrefs() {
      setVisible(true);
    }
    window.addEventListener('jardinseguro:open-privacy', openPrefs);
    return () => window.removeEventListener('jardinseguro:open-privacy', openPrefs);
  }, []);

  function choose(level: 'all' | 'essential') {
    try {
      localStorage.setItem(CONSENT_KEY, level);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="js-consent-bar" role="dialog" aria-label="Preferencias de privacidad">
      <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink)' }}>
        Usamos almacenamiento local para guardar tu lista de plantas y cookies técnicas/publicitarias para mantener
        JardínSeguro gratuito. <a href="/privacidad/">Política de Privacidad</a>.
      </p>
      <div style={{ display: 'flex', gap: '8px', flexShrink: 0, flexWrap: 'wrap' }}>
        <button type="button" className="btn-linen btn-sm" onClick={() => choose('essential')}>
          Solo esenciales
        </button>
        <button type="button" className="btn-forest btn-sm" onClick={() => choose('all')}>
          Aceptar
        </button>
      </div>
    </div>
  );
}
