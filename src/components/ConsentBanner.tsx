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
      <p className="js-consent-text">
        Guardamos tu lista en tu navegador y usamos cookies técnicas y publicitarias para mantener JardínSeguro
        gratuito. <a href="/privacidad/">Privacidad</a>.
      </p>
      <div className="js-consent-actions">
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
