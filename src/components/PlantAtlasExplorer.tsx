import React, { useMemo, useState } from 'react';
import type { HabitatType, MemberType, PlantCategory, PlantProfile } from '../types/plant';
import {
  getPlantCategory,
  getWorstSafetyForHousehold,
  matchesPlantQuery,
  MEMBER_LABELS,
  PLANT_CATEGORIES,
  SAFETY_LABELS,
} from '../lib/safetyEngine';
import BotanicalPlateSvg from './BotanicalPlateSvg';
import { getPlantPhoto } from '../data/plantImages';

interface PlantAtlasExplorerProps {
  readonly plants: readonly PlantProfile[];
}

const PAGE_SIZE = 18;

export default function PlantAtlasExplorer({ plants }: PlantAtlasExplorerProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | PlantCategory>('all');
  const [species, setSpecies] = useState<'all' | MemberType>('all');
  const [safety, setSafety] = useState<'all' | 'safe' | 'toxic'>('all');
  const [habitat, setHabitat] = useState<'all' | HabitatType>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const categoryCounts = useMemo(() => {
    const map = new Map<PlantCategory, number>();
    for (const p of plants) {
      const cat = getPlantCategory(p);
      map.set(cat, (map.get(cat) ?? 0) + 1);
    }
    return map;
  }, [plants]);

  const filtered = useMemo(() => {
    return plants.filter((p) => {
      if (category !== 'all' && getPlantCategory(p) !== category) return false;
      if (!matchesPlantQuery(p, query)) return false;
      if (habitat !== 'all' && p.habitat !== habitat && p.habitat !== 'ambos') return false;
      const lvl =
        species === 'all' ? getWorstSafetyForHousehold(p, ['perros', 'gatos', 'ninos']) : p.toxicity[species];
      if (safety === 'safe' && lvl !== 'safe') return false;
      if (safety === 'toxic' && lvl === 'safe') return false;
      return true;
    });
  }, [plants, category, query, species, safety, habitat]);

  const visiblePlants = filtered.slice(0, visibleCount);
  const remaining = Math.max(0, filtered.length - visiblePlants.length);
  const hasFilters = Boolean(query.trim()) || category !== 'all' || species !== 'all' || safety !== 'all' || habitat !== 'all';

  function resetAll() {
    setQuery('');
    setCategory('all');
    setSpecies('all');
    setSafety('all');
    setHabitat('all');
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div>
      {/* 10 Botanical Category Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }} role="tablist" aria-label="10 categorías botánicas">
        <button
          type="button"
          className={`member-pill ${category === 'all' ? 'is-active' : ''}`}
          style={{ padding: '6px 12px', fontSize: '0.8rem' }}
          onClick={() => {
            setCategory('all');
            setVisibleCount(PAGE_SIZE);
          }}
        >
          🌿 Todas ({plants.length})
        </button>
        {PLANT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`member-pill ${category === cat.id ? 'is-active' : ''}`}
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            onClick={() => {
              setCategory(cat.id);
              setVisibleCount(PAGE_SIZE);
            }}
          >
            {cat.icon} {cat.label} ({categoryCounts.get(cat.id) ?? 0})
          </button>
        ))}
      </div>
      <div className="atlas-filter-bar">
        <input
          type="search"
          className="spotlight-input atlas-search-input"
          placeholder="Buscar por nombre, apodo o especie..."
          aria-label="Buscar en el atlas de plantas"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
        />
        <div className="atlas-select-group">
          <select
            aria-label="Filtrar por especie"
            className="spotlight-input atlas-select"
            value={species}
            onChange={(e) => {
              setSpecies(e.target.value as 'all' | MemberType);
              setVisibleCount(PAGE_SIZE);
            }}
          >
            <option value="all">Perros, Gatos y Niños</option>
            <option value="perros">Solo Perros</option>
            <option value="gatos">Solo Gatos</option>
            <option value="ninos">Solo Niños</option>
          </select>
          <select
            aria-label="Filtrar por seguridad"
            className="spotlight-input atlas-select"
            value={safety}
            onChange={(e) => {
              setSafety(e.target.value as 'all' | 'safe' | 'toxic');
              setVisibleCount(PAGE_SIZE);
            }}
          >
            <option value="all">Seguras y tóxicas</option>
            <option value="safe">100% Seguras</option>
            <option value="toxic">Con riesgo / Tóxicas</option>
          </select>
          <select
            aria-label="Filtrar por ubicación"
            className="spotlight-input atlas-select"
            value={habitat}
            onChange={(e) => {
              setHabitat(e.target.value as 'all' | HabitatType);
              setVisibleCount(PAGE_SIZE);
            }}
          >
            <option value="all">Interior y Exterior</option>
            <option value="interior">Interior</option>
            <option value="exterior">Exterior / Patio</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
          Mostrando <strong>{visiblePlants.length}</strong> de <strong>{filtered.length}</strong> fichas
          {filtered.length !== plants.length ? ` (de ${plants.length} totales)` : ' botánicas verificadas'}.
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={resetAll}
            style={{ border: 0, background: 'transparent', color: 'var(--clay)', fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer' }}
          >
            Limpiar filtros ✕
          </button>
        )}
      </div>

      {visiblePlants.length === 0 ? (
        <div className="plant-card" style={{ textAlign: 'center', padding: '32px' }}>
          <p style={{ margin: '0 0 12px', color: 'var(--ink-muted)' }}>
            No encontramos plantas que coincidan con esos filtros.
          </p>
          <button type="button" className="btn-linen btn-sm" onClick={resetAll} style={{ margin: '0 auto' }}>
            Ver las {plants.length} plantas
          </button>
        </div>
      ) : (
        <div className="herb-grid-3">
          {visiblePlants.map((plant) => {
            const worst =
              species === 'all'
                ? getWorstSafetyForHousehold(plant, ['perros', 'gatos', 'ninos'])
                : plant.toxicity[species];
            const badgeText =
              species === 'all'
                ? SAFETY_LABELS[worst]
                : `${SAFETY_LABELS[worst]} (${MEMBER_LABELS[species]})`;

            return (
              <article key={plant.slug} className="plant-card">
                {getPlantPhoto(plant.slug) && (
                  <a href={`/plantas/${plant.slug}/`} className="plant-card-thumb" aria-label={`Ver ficha de ${plant.commonName}`}>
                    <img
                      src={getPlantPhoto(plant.slug)!.url}
                      alt={`${plant.commonName} (${plant.scientificName})`}
                      width="400"
                      height="200"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                )}
                <div className="plant-card-head">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
                    <BotanicalPlateSvg plant={plant} size={44} />
                    <div style={{ minWidth: 0 }}>
                      <h2 style={{ fontSize: '1.08rem', marginBottom: '2px' }}>
                        <a href={`/plantas/${plant.slug}/`} className="plant-title-link">
                          {plant.commonName}
                        </a>
                      </h2>
                      <span className="plant-sci mono">{plant.scientificName}</span>
                    </div>
                  </div>
                  <span className={`safety-pill is-${worst}`}>{badgeText}</span>
                </div>

                <p className="plant-summary-clamp">{plant.summary}</p>

                <div style={{ marginTop: 'auto', display: 'grid', gap: '10px', paddingTop: '4px' }}>
                  <div className="species-row">
                    {(['perros', 'gatos', 'ninos'] as const).map((m) => (
                      <span
                        key={m}
                        className={`species-chip is-${plant.toxicity[m]} ${species === m ? 'is-focused' : ''}`}
                      >
                        {MEMBER_LABELS[m]}: {SAFETY_LABELS[plant.toxicity[m]]}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--sage-soft)', paddingTop: '8px' }}>
                    <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '64%' }}>
                      {plant.regionalAliases.slice(0, 2).join(' · ')}
                    </span>
                    <a href={`/plantas/${plant.slug}/`} style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--clay)', whiteSpace: 'nowrap' }}>
                      Ver ficha →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {remaining > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '28px', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-forest"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            Cargar más plantas ({Math.min(PAGE_SIZE, remaining)} de {remaining} restantes) ↓
          </button>
          <button
            type="button"
            className="btn-linen"
            onClick={() => setVisibleCount(filtered.length)}
          >
            Mostrar todas ({filtered.length})
          </button>
        </div>
      )}
    </div>
  );
}
