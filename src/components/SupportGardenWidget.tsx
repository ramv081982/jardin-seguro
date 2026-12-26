import React, { useState } from 'react';

interface SupportGardenWidgetProps {
  readonly binanceId: string;
  readonly donationUrl: string;
}

const TIERS = [
  {
    amount: 5,
    tag: 'Un gesto rápido',
    title: 'Menos que un premio para tu mascota',
    impact: 'Mantiene el buscador instantáneo y las 130 fichas activas sin muros de pago durante urgencias.',
    popular: false,
  },
  {
    amount: 10,
    tag: 'Más elegido',
    title: 'Protege a las próximas familias',
    impact: 'Ayuda a investigar, cruzar nombres regionales y verificar 5 nuevas fichas botánicas con la ASPCA.',
    popular: true,
  },
  {
    amount: 25,
    tag: 'Impulsor del Atlas',
    title: 'Acelera la meta de 250 plantas',
    impact: 'Financia la expansión de nuevas especies de exterior, árboles frutales y guías de prevención.',
    popular: false,
  },
] as const;

export default function SupportGardenWidget({ binanceId, donationUrl }: SupportGardenWidgetProps) {
  const [selected, setSelected] = useState<number>(10);
  const [customRaw, setCustomRaw] = useState<string>('');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [shareMsg, setShareMsg] = useState<string>('');

  const amount = isCustom ? Math.max(1, Math.min(500, Number(customRaw) || 10)) : selected;
  const activeTier = TIERS.find((t) => !isCustom && t.amount === selected);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(binanceId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setShareMsg(`Binance ID: ${binanceId}`);
    }
  }

  async function handleShare() {
    const url = 'https://jardinseguro.com/';
    const text =
      'Encontré este atlas gratuito en español con 130 plantas verificadas con la ASPCA para saber cuáles son tóxicas o seguras para perros, gatos y niños: https://jardinseguro.com/';

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'JardínSeguro', text, url });
        setShareMsg('¡Gracias! Compartirlo puede evitar una urgencia veterinaria a otra familia.');
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setShareMsg('¡Enlace copiado! Compártelo en tu grupo de mascotas, familia o vecinos.');
    } catch {
      setShareMsg(url);
    }
  }

  return (
    <div className="sg-widget">
      <div className="sg-head">
        <span className="safety-pill is-safe" style={{ marginBottom: '8px' }}>
          100% voluntario · Nunca bloquearemos una alerta en una urgencia
        </span>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>
          Elige el impacto que quieres dejar hoy
        </h2>
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
          Todo el Atlas y el Auditor ya están desbloqueados para ti. Tu aporte simplemente paga hacia adelante para que
          la próxima persona que busque ayuda de madrugada encuentre una respuesta clara y gratuita.
        </p>
      </div>

      {/* Choice Architecture: 3 Anchored Tiers + Custom */}
      <div className="sg-tier-grid" role="radiogroup" aria-label="Elegir monto de apoyo voluntario">
        {TIERS.map((tier) => {
          const active = !isCustom && selected === tier.amount;
          return (
            <button
              key={tier.amount}
              type="button"
              role="radio"
              aria-checked={active}
              className={`sg-tier-card ${active ? 'is-selected' : ''} ${tier.popular ? 'is-popular' : ''}`}
              onClick={() => {
                setIsCustom(false);
                setSelected(tier.amount);
              }}
            >
              <span className={`sg-tier-tag ${tier.popular ? 'is-clay' : ''}`}>{tier.tag}</span>
              <strong className="sg-tier-price">${tier.amount} USD</strong>
              <span className="sg-tier-title">{tier.title}</span>
              <span className="sg-tier-impact">{tier.impact}</span>
            </button>
          );
        })}

        <div
          className={`sg-tier-card ${isCustom ? 'is-selected' : ''}`}
          onClick={() => setIsCustom(true)}
        >
          <span className="sg-tier-tag">A tu medida</span>
          <div className="sg-custom-box">
            <span>$</span>
            <input
              type="number"
              min={1}
              max={500}
              step={1}
              inputMode="numeric"
              aria-label="Monto personalizado en USD"
              placeholder="15"
              value={customRaw}
              onFocus={() => setIsCustom(true)}
              onChange={(e) => {
                setIsCustom(true);
                setCustomRaw(e.target.value);
              }}
            />
            <span>USD</span>
          </div>
          <span className="sg-tier-title">Cualquier monto suma</span>
          <span className="sg-tier-impact">
            Incluso $3 USD ayudan a sostener el servidor rápido y libre de muros de pago.
          </span>
        </div>
      </div>

      {/* Concrete Personal Impact Callout */}
      <div className="sg-impact-bar">
        <span className="sg-impact-dot" aria-hidden="true" />
        <p style={{ margin: 0, fontSize: '0.88rem' }}>
          <strong>Con tu aporte de ${amount} USD:</strong>{' '}
          {activeTier
            ? activeTier.impact
            : 'Ayudas directamente a verificar nuevas plantas con la ASPCA y mantener el buscador gratuito 24/7.'}
        </p>
      </div>

      {/* Primary Global Card / Apple Pay Checkout (Gumroad) */}
      {donationUrl && (
        <div className="sg-card-checkout">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '0.98rem', color: 'var(--forest)' }}>
                Donar con Tarjeta, Apple Pay o Google Pay
              </strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                Visa · Mastercard · Amex · Apple Pay · Pago seguro internacional en USD
              </span>
            </div>
            <a
              href={donationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-clay"
            >
              Apoyar con ${amount} USD ahora →
            </a>
          </div>
        </div>
      )}

      {/* Binance Pay Frictionless Box */}
      <div className="sg-binance-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="sg-binance-pill">BINANCE PAY</span>
            <strong style={{ fontSize: '0.94rem', color: 'var(--forest)' }}>
              Enviar ${amount} USDT / USDC (0% de comisión interna)
            </strong>
          </div>
          <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--clay)' }}>
            ${amount}.00 USD
          </span>
        </div>

        <div className="sg-binance-row">
          <div>
            <span style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)' }}>
              Binance ID (UID)
            </span>
            <code className="mono" style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--forest)' }}>
              {binanceId}
            </code>
          </div>
          <button type="button" className="btn-clay" onClick={handleCopy}>
            {copied ? 'Binance ID copiado ✓' : `Copiar ID para donar $${amount} →`}
          </button>
        </div>

        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
          En la app de Binance: toca <strong>Pay → Enviar → Binance ID</strong>, pega <strong>{binanceId}</strong> e
          ingresa <strong>${amount} USDT</strong> (o USDC). Llega al instante sin intermediarios.
        </p>
      </div>

      {/* Zero-Cost Reciprocity Option */}
      <div className="sg-share-row">
        <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
          <strong>¿Hoy no puedes donar?</strong> Compartir JardínSeguro en un grupo de mascotas o familia también salva
          vidas y nos ayuda muchísimo.
        </p>
        <button type="button" className="btn-linen btn-sm" onClick={handleShare}>
          Compartir JardínSeguro ↗
        </button>
      </div>

      {shareMsg && (
        <div
          role="status"
          aria-live="polite"
          style={{
            padding: '10px 14px',
            borderRadius: '12px',
            background: 'var(--safe-bg)',
            border: '1px solid var(--safe-bd)',
            color: 'var(--safe-fg)',
            fontSize: '0.86rem',
            fontWeight: 600,
          }}
        >
          {shareMsg}
        </div>
      )}
    </div>
  );
}
