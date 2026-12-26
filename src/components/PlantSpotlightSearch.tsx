import React, { useMemo, useState } from 'react';
import type { PlantProfile } from '../types/plant';
import { getWorstSafetyForHousehold, matchesPlantQuery, SAFETY_LABELS } from '../lib/safetyEngine';
import BotanicalPlateSvg from './BotanicalPlateSvg';

interface PlantSpotlightSearchProps {
  readonly plants: readonly PlantProfile[];
}

const QUICK_TERMS = ['Poto', 'Lirio', 'Aloe vera', 'Monstera', 'Calathea', 'Cica'];

export default function PlantSpotlightSearch({ plants }: PlantSpotlightSearchProps) {
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    if (!query.trim()) {
      return plants.slice(0, 5);
    }
    return plants.filter((p) => matchesPlantQuery(p, query)).slice(0, 6);
  }, [plants, query]);

  return (
    <div className="spotlight-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px' }}>
        <strong style={{ fontSize: '0.96rem', color: 'var(--forest)' }}>Buscador Toxicológico Instantáneo</strong>
        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{plants.length} plantas ASPCA</span>
      </div>

      <input
        type="search"
        className="spotlight-input"
        placeholder="Buscar planta (Poto, Lirio, Sábila, Calathea)..."
        aria-label="Buscar planta en el atlas toxicológico"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
        {QUICK_TERMS.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => setQuery(term)}
            style={{
              border: '1px solid var(--sage-line)',
              background: 'var(--linen)',
              color: 'var(--forest)',
              borderRadius: '999px',
              padding: '4px 10px',
              fontSize: '0.74rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {term}
          </button>
        ))}
      </div>

      <div className="spotlight-results">
        {matches.length === 0 ? (
          <p style={{ margin: '8px 0 0', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
            No encontramos &ldquo;{query}&rdquo;. Prueba con el nombre científico o explora el{' '}
            <a href="/plantas/">Atlas completo</a>.
          </p>
        ) : (
          matches.map((p) => {
            const worst = getWorstSafetyForHousehold(p, ['perros', 'gatos', 'ninos']);
            return (
              <a key={p.slug} href={`/plantas/${p.slug}/`} className="spotlight-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <BotanicalPlateSvg plant={p} size={36} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--forest)' }}>{p.commonName}</strong>
                    <span className="plant-sci mono">{p.scientificName}</span>
                  </div>
                </div>
                <span className={`safety-pill is-${worst}`}>{SAFETY_LABELS[worst]}</span>
              </a>
            );
          })
        )}
      </div>
    </div>
  );
}
