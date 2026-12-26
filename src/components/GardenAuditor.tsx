import React, { useEffect, useMemo, useState } from 'react';
import type { MemberType, PlantProfile, SafetyLevel } from '../types/plant';
import {
  evaluateGarden,
  getWorstSafetyForHousehold,
  matchesPlantQuery,
  MEMBER_LABELS,
  SAFETY_LABELS,
} from '../lib/safetyEngine';
import BotanicalPlateSvg from './BotanicalPlateSvg';

interface GardenAuditorProps {
  readonly plants: readonly PlantProfile[];
}

const STORAGE_KEY = 'jardinseguro_auditor_v1';

export default function GardenAuditor({ plants }: GardenAuditorProps) {
  const [members, setMembers] = useState<MemberType[]>(['perros', 'gatos']);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    'poto-telefono',
    'calathea-orbifolia',
  ]);
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'safe' | 'risk'>('all');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { members?: MemberType[]; slugs?: string[] };
      if (Array.isArray(parsed.members) && parsed.members.length > 0) {
        setMembers(parsed.members.filter((m) => m === 'perros' || m === 'gatos' || m === 'ninos'));
      }
      if (Array.isArray(parsed.slugs)) {
        const valid = new Set(plants.map((p) => p.slug));
        setSelectedSlugs(parsed.slugs.filter((s) => valid.has(s)));
      }
    } catch {
      // Ignore storage errors
    }
  }, [plants]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ members, slugs: selectedSlugs }));
    } catch {
      // Ignore storage errors
    }
  }, [members, selectedSlugs]);

  const bySlug = useMemo(() => new Map(plants.map((p) => [p.slug, p])), [plants]);

  function toggleMember(m: MemberType) {
    setMembers((prev) => {
      if (prev.includes(m)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== m);
      }
      return [...prev, m];
    });
  }

  function togglePlant(slug: string) {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }

  const filteredCatalog = useMemo(() => {
    return plants.filter((p) => {
      if (!matchesPlantQuery(p, query)) return false;
      const worst = getWorstSafetyForHousehold(p, members);
      if (filterMode === 'safe' && worst !== 'safe') return false;
      if (filterMode === 'risk' && worst === 'safe') return false;
      return true;
    });
  }, [plants, query, members, filterMode]);

  const selectedPlants = useMemo(
    () => selectedSlugs.map((s) => bySlug.get(s)).filter((p): p is PlantProfile => Boolean(p)),
    [selectedSlugs, bySlug],
  );

  const audit = useMemo(() => evaluateGarden(selectedPlants, members), [selectedPlants, members]);

  const statusHeadline =
    audit.overallStatus === 'empty'
      ? 'Añade las plantas de tu hogar'
      : audit.overallStatus === 'safe'
        ? 'Tu jardín es seguro para tu hogar'
        : audit.overallStatus === 'caution'
          ? 'Precaución leve detectada'
          : 'Riesgo toxicológico activo';

  function swapPlant(oldSlug: string, newSlug: string) {
    setSelectedSlugs((prev) => {
      const withoutOld = prev.filter((s) => s !== oldSlug);
      return withoutOld.includes(newSlug) ? withoutOld : [...withoutOld, newSlug];
    });
  }

  return (
    <div>
      {/* Top Household Profile & Search Ribbon */}
      <div className="auditor-ribbon">
        <div>
          <span style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: 'var(--ink-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            1. ¿Quién vive en tu casa?
          </span>
          <div className="member-toggle-group" role="group" aria-label="Perfil del hogar">
            {(['perros', 'gatos', 'ninos'] as const).map((m) => {
              const active = members.includes(m);
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={active}
                  className={`member-pill ${active ? 'is-active' : ''}`}
                  onClick={() => toggleMember(m)}
                >
                  {m === 'perros' ? '🐶' : m === 'gatos' ? '🐱' : '👶'} {MEMBER_LABELS[m]}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', flex: '1 1 280px', justifyContent: 'flex-end' }}>
          <input
            type="search"
            className="spotlight-input"
            style={{ maxWidth: '300px', padding: '10px 14px', fontSize: '0.88rem' }}
            placeholder="Filtrar planta o apodo..."
            aria-label="Filtrar plantas en el auditor"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            aria-label="Filtrar por nivel de riesgo"
            className="spotlight-input"
            style={{ width: 'auto', padding: '10px 12px', fontSize: '0.86rem' }}
            value={filterMode}
            onChange={(e) => setFilterMode(e.target.value as 'all' | 'safe' | 'risk')}
          >
            <option value="all">Todas ({plants.length})</option>
            <option value="safe">Solo seguras</option>
            <option value="risk">Solo con riesgo</option>
          </select>
        </div>
      </div>

      {/* Split-Pane Workbench */}
      <div className="auditor-shell">
        {/* Left: Botanical Picker Catalog */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <strong style={{ fontSize: '0.94rem', color: 'var(--forest)' }}>
              2. Marca las plantas que tienes o quieres comprar ({filteredCatalog.length})
            </strong>
            {selectedSlugs.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedSlugs([])}
                style={{ border: 0, background: 'transparent', color: 'var(--clay)', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
              >
                Limpiar selección
              </button>
            )}
          </div>

          <div className="auditor-catalog-grid">
            {filteredCatalog.map((plant) => {
              const picked = selectedSlugs.includes(plant.slug);
              const worst: SafetyLevel = getWorstSafetyForHousehold(plant, members);
              return (
                <article key={plant.slug} className={`auditor-item ${picked ? 'is-picked' : ''}`}>
                  <div className="plant-card-head">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <BotanicalPlateSvg plant={plant} size={40} />
                      <div style={{ minWidth: 0 }}>
                        <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--forest)' }}>
                          {plant.commonName}
                        </strong>
                        <span className="plant-sci mono">{plant.scientificName}</span>
                      </div>
                    </div>
                    <span className={`safety-pill is-${worst}`}>{SAFETY_LABELS[worst]}</span>
                  </div>

                  <div className="species-row">
                    {members.map((m) => (
                      <span key={m} className={`species-chip is-${plant.toxicity[m]}`}>
                        {MEMBER_LABELS[m]}: {SAFETY_LABELS[plant.toxicity[m]]}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '6px', gap: '8px' }}>
                    <button
                      type="button"
                      className={picked ? 'btn-forest btn-sm' : 'btn-linen btn-sm'}
                      onClick={() => togglePlant(plant.slug)}
                    >
                      {picked ? '✓ En mi jardín' : '+ Añadir'}
                    </button>
                    <a href={`/plantas/${plant.slug}/`} style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                      Ficha →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky Live Safety Report */}
        <aside className="auditor-report" aria-live="polite">
          <div className={`gauge-banner is-${audit.overallStatus}`}>
            <div>
              <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Semáforo del Hogar
              </span>
              <strong style={{ fontSize: '1.08rem', display: 'block', marginTop: '2px' }}>{statusHeadline}</strong>
              <span style={{ fontSize: '0.8rem' }}>
                {audit.totalSelected} plantas · {audit.safeCount} seguras · {audit.flaggedPlants.length} con alerta
              </span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="gauge-score">{audit.totalSelected === 0 ? '—' : `${audit.scorePercent}%`}</div>
              <span style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.85 }}>
                Índice de seguridad
              </span>
            </div>
          </div>

          {audit.flaggedPlants.length > 0 ? (
            <div style={{ display: 'grid', gap: '12px' }}>
              <strong style={{ fontSize: '0.9rem', color: 'var(--forest)' }}>
                Reemplazos seguros recomendados
              </strong>
              {audit.flaggedPlants.map(({ plant, worstLevel, affectedMembers }) => {
                const swaps = plant.safeAlternatives
                  .map((s) => bySlug.get(s))
                  .filter((p): p is PlantProfile => Boolean(p))
                  .slice(0, 2);

                return (
                  <div
                    key={plant.slug}
                    style={{
                      padding: '12px',
                      borderRadius: '14px',
                      background: 'var(--linen)',
                      border: '1px solid var(--sage-line)',
                      display: 'grid',
                      gap: '8px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <strong style={{ fontSize: '0.88rem' }}>{plant.commonName}</strong>
                      <span className={`safety-pill is-${worstLevel}`}>{SAFETY_LABELS[worstLevel]}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      Afecta a: <strong>{affectedMembers.map((m) => MEMBER_LABELS[m]).join(', ')}</strong>. Principio:{' '}
                      {plant.toxicPrinciple}.
                    </p>
                    {swaps.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {swaps.map((sw) => (
                          <button
                            key={sw.slug}
                            type="button"
                            onClick={() => swapPlant(plant.slug, sw.slug)}
                            style={{
                              border: '1px solid var(--safe-bd)',
                              background: 'var(--safe-bg)',
                              color: 'var(--safe-fg)',
                              borderRadius: '999px',
                              padding: '4px 10px',
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            Cambiar por {sw.commonName} ↻
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : audit.totalSelected > 0 ? (
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--safe-fg)' }}>
              Excelente: ninguna de las {audit.totalSelected} plantas seleccionadas figura como tóxica para{' '}
              <strong>{members.map((m) => MEMBER_LABELS[m]).join(', ')}</strong> según la ASPCA.
            </p>
          ) : (
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Selecciona las plantas de tu sala, balcón o patio en la columna izquierda para calcular tu índice de
              seguridad en tiempo real. Tu lista se guarda solo en tu navegador.
            </p>
          )}

          <div style={{ borderTop: '1px solid var(--sage-line)', paddingTop: '14px', display: 'grid', gap: '8px' }}>
            <a href="/urgencias/" className="btn-clay btn-sm" style={{ width: '100%' }}>
              ¿Ingestión reciente? Ver protocolo de urgencias →
            </a>
            <a href="/seguridad-exterior/" className="btn-linen btn-sm" style={{ width: '100%' }}>
              Checklist de vallas, piscinas y productos pet-safe
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
