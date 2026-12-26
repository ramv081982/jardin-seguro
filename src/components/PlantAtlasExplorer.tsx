import React, { useMemo, useState } from 'react';
import type { HabitatType, MemberType, PlantProfile } from '../types/plant';
import { getWorstSafetyForHousehold, matchesPlantQuery, MEMBER_LABELS, SAFETY_LABELS } from '../lib/safetyEngine';
import BotanicalPlateSvg from './BotanicalPlateSvg';

interface PlantAtlasExplorerProps {
  readonly plants: readonly PlantProfile[];
}

export default function PlantAtlasExplorer({ plants }: PlantAtlasExplorerProps) {
  const [query, setQuery] = useState('');
  const [species, setSpecies] = useState<'all' | MemberType>('all');
  const [safety, setSafety] = useState<'all' | 'safe' | 'toxic'>('all');
  const [habitat, setHabitat] = useState<'all' | HabitatType>('all');

  const filtered = useMemo(() => {
    return plants.filter((p) => {
      if (!matchesPlantQuery(p, query)) return false;
      if (habitat !== 'all' && p.habitat !== habitat && p.habitat !== 'ambos') return false;
      const lvl =
        species === 'all' ? getWorstSafetyForHousehold(p, ['perros', 'gatos', 'ninos']) : p.toxicity[species];
      if (safety === 'safe' && lvl !== 'safe') return false;
      if (safety === 'toxic' && lvl === 'safe') return false;
      return true;
    });
  }, [plants, query, species, safety, habitat]);

  return (
    <div>
      <div className="auditor-ribbon">
        <input
          type="search"
          className="spotlight-input"
          style={{ flex: '1 1 260px', maxWidth: '380px', padding: '10px 14px', fontSize: '0.9rem' }}
          placeholder="Buscar por nombre, apodo regional o especie..."
          aria-label="Buscar en el atlas de plantas"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <select
            aria-label="Filtrar por especie"
            className="spotlight-input"
            style={{ width: 'auto', padding: '9px 12px', fontSize: '0.86rem' }}
            value={species}
            onChange={(e) => setSpecies(e.target.value as 'all' | MemberType)}
          >
            <option value="all">Perros, Gatos y Niños</option>
            <option value="perros">Solo Perros</option>
            <option value="gatos">Solo Gatos</option>
            <option value="ninos">Solo Niños</option>
          </select>
          <select
            aria-label="Filtrar por seguridad"
            className="spotlight-input"
            style={{ width: 'auto', padding: '9px 12px', fontSize: '0.86rem' }}
            value={safety}
            onChange={(e) => setSafety(e.target.value as 'all' | 'safe' | 'toxic')}
          >
            <option value="all">Seguras y tóxicas</option>
            <option value="safe">100% Seguras</option>
            <option value="toxic">Con riesgo / Tóxicas</option>
          </select>
          <select
            aria-label="Filtrar por ubicación"
            className="spotlight-input"
            style={{ width: 'auto', padding: '9px 12px', fontSize: '0.86rem' }}
            value={habitat}
            onChange={(e) => setHabitat(e.target.value as 'all' | HabitatType)}
          >
            <option value="all">Interior y Exterior</option>
            <option value="interior">Interior</option>
            <option value="exterior">Exterior / Patio</option>
          </select>
        </div>
      </div>

      <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
        Mostrando <strong>{filtered.length}</strong> de {plants.length} fichas botánicas verificadas.
      </p>

      <div className="herb-grid-3">
        {filtered.map((plant) => {
          const worst =
            species === 'all'
              ? getWorstSafetyForHousehold(plant, ['perros', 'gatos', 'ninos'])
              : plant.toxicity[species];
          return (
            <article key={plant.slug} className="plant-card">
              <div className="plant-card-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
                  <BotanicalPlateSvg plant={plant} size={44} />
                  <div style={{ minWidth: 0 }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '2px' }}>{plant.commonName}</h3>
                    <span className="plant-sci mono">{plant.scientificName}</span>
                  </div>
                </div>
                <span className={`safety-pill is-${worst}`}>{SAFETY_LABELS[worst]}</span>
              </div>

              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>{plant.summary}</p>

              <div className="species-row">
                {(['perros', 'gatos', 'ninos'] as const).map((m) => (
                  <span key={m} className={`species-chip is-${plant.toxicity[m]}`}>
                    {MEMBER_LABELS[m]}: {SAFETY_LABELS[plant.toxicity[m]]}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                  {plant.regionalAliases.slice(0, 2).join(' · ')}
                </span>
                <a href={`/plantas/${plant.slug}/`} style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--clay)' }}>
                  Ver ficha →
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
