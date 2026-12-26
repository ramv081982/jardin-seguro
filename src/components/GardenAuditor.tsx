import React, { useEffect, useMemo, useState } from 'react';
import type { MemberType, PlantCategory, PlantProfile, SafetyLevel } from '../types/plant';
import {
  evaluateGarden,
  getPlantCategory,
  getWorstSafetyForHousehold,
  matchesPlantQuery,
  MEMBER_LABELS,
  PLANT_CATEGORIES,
  SAFETY_LABELS,
} from '../lib/safetyEngine';
import BotanicalPlateSvg from './BotanicalPlateSvg';
import { getPlantPhoto } from '../data/plantImages';

interface GardenAuditorProps {
  readonly plants: readonly PlantProfile[];
}

type DashView = 'atlas' | 'my-garden';

const STORAGE_KEY = 'jardinseguro_auditor_v1';
const PAGE_SIZE = 18;

export default function GardenAuditor({ plants }: GardenAuditorProps) {
  const [members, setMembers] = useState<MemberType[]>(['perros', 'gatos']);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    'poto-telefono',
    'calathea-orbifolia',
  ]);
  const [dashView, setDashView] = useState<DashView>('atlas');
  const [activeCategory, setActiveCategory] = useState<'all' | PlantCategory>('all');
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'safe' | 'risk'>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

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

  const categoryCounts = useMemo(() => {
    const map = new Map<PlantCategory, { total: number; safe: number; risk: number }>();
    for (const c of PLANT_CATEGORIES) map.set(c.id, { total: 0, safe: 0, risk: 0 });
    for (const p of plants) {
      const cat = getPlantCategory(p);
      const cur = map.get(cat) ?? { total: 0, safe: 0, risk: 0 };
      cur.total += 1;
      if (getWorstSafetyForHousehold(p, members) === 'safe') cur.safe += 1;
      else cur.risk += 1;
      map.set(cat, cur);
    }
    return map;
  }, [plants, members]);

  function toggleMember(m: MemberType) {
    setMembers((prev) => {
      if (prev.includes(m)) return prev.length === 1 ? prev : prev.filter((item) => item !== m);
      return [...prev, m];
    });
  }

  function togglePlant(slug: string) {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }

  function swapPlant(oldSlug: string, newSlug: string) {
    setSelectedSlugs((prev) => {
      const withoutOld = prev.filter((s) => s !== oldSlug);
      return withoutOld.includes(newSlug) ? withoutOld : [...withoutOld, newSlug];
    });
  }

  const selectedPlants = useMemo(
    () => selectedSlugs.map((s) => bySlug.get(s)).filter((p): p is PlantProfile => Boolean(p)),
    [selectedSlugs, bySlug],
  );

  const audit = useMemo(() => evaluateGarden(selectedPlants, members), [selectedPlants, members]);

  const filteredCatalog = useMemo(() => {
    const base = dashView === 'my-garden' ? selectedPlants : plants;
    return base.filter((p) => {
      if (activeCategory !== 'all' && getPlantCategory(p) !== activeCategory) return false;
      if (!matchesPlantQuery(p, query)) return false;
      const worst = getWorstSafetyForHousehold(p, members);
      if (filterMode === 'safe' && worst !== 'safe') return false;
      if (filterMode === 'risk' && worst === 'safe') return false;
      return true;
    });
  }, [plants, selectedPlants, dashView, activeCategory, query, members, filterMode]);

  const visibleCatalog = filteredCatalog.slice(0, visibleCount);
  const remaining = Math.max(0, filteredCatalog.length - visibleCatalog.length);

  const activeCategoryObj = PLANT_CATEGORIES.find((c) => c.id === activeCategory);
  const topBarTitle =
    dashView === 'my-garden'
      ? `Mi Jardín (${selectedPlants.length})`
      : activeCategoryObj
        ? `${activeCategoryObj.icon} ${activeCategoryObj.label}`
        : 'Dashboard y Atlas Botánico';

  const statusHeadline =
    audit.overallStatus === 'empty'
      ? 'Añade las plantas de tu hogar'
      : audit.overallStatus === 'safe'
        ? 'Tu jardín es 100% seguro'
        : audit.overallStatus === 'caution'
          ? 'Precaución leve detectada'
          : 'Riesgo toxicológico activo';

  const ringStroke =
    audit.overallStatus === 'safe'
      ? '#34D399'
      : audit.overallStatus === 'caution'
        ? '#FBBF24'
        : audit.overallStatus === 'danger'
          ? '#F87171'
          : '#94A3B8';

  const ringDash = audit.totalSelected === 0 ? 0 : (audit.scorePercent / 100) * 188.5;
  const maxCatTotal = Math.max(1, ...Array.from(categoryCounts.values()).map((v) => v.total));
  const chartCategories = PLANT_CATEGORIES.slice(0, 6);

  return (
    <div className="js-app-root">
      <div className="js-app-shell">
        {sidebarOpen && (
          <div className="js-drawer-backdrop" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
        )}

        {/* LEFT DEEP FOREST BOTANICAL SAAS SIDEBAR */}
        <aside className={`js-sidebar ${sidebarOpen ? 'is-open' : ''}`} aria-label="Navegación del Dashboard Botánico">
          <div className="js-side-brand">
            <a href="/" className="js-side-logo">
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="36" height="36" rx="18" fill="#1F3B2E" stroke="#34D399" strokeWidth="1.2" />
                <path d="M20 9C14.5 11.5 11 16.5 11 22.2C11 27.1 15 30.8 20 31.2C25 30.8 29 27.1 29 22.2C29 16.5 25.5 11.5 20 9Z" fill="#2F6B4B" />
                <path d="M20 12.5V29.5" stroke="#FAF8F3" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="29.5" cy="10.5" r="4" fill="#C85A32" />
              </svg>
              <span>
                <strong>Jardín</strong><em>Seguro</em>
              </span>
            </a>
            <button type="button" className="js-side-close" onClick={() => setSidebarOpen(false)} aria-label="Cerrar menú">
              ✕
            </button>
          </div>

          <nav className="js-side-nav">
            <span className="js-side-group">ESPACIO DE TRABAJO</span>
            <button
              type="button"
              className={`js-side-item ${dashView === 'atlas' && activeCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => {
                setDashView('atlas');
                setActiveCategory('all');
                setVisibleCount(PAGE_SIZE);
                setSidebarOpen(false);
              }}
            >
              <span>🌿 Atlas Completo</span>
              <span className="js-side-badge">{plants.length}</span>
            </button>
            <button
              type="button"
              className={`js-side-item ${dashView === 'my-garden' ? 'is-active' : ''}`}
              onClick={() => {
                setDashView('my-garden');
                setActiveCategory('all');
                setVisibleCount(PAGE_SIZE);
                setSidebarOpen(false);
              }}
            >
              <span>🏡 Mi Jardín</span>
              <span className="js-side-badge">{selectedPlants.length}</span>
            </button>

            <span className="js-side-group">10 CATEGORÍAS BOTÁNICAS</span>
            {PLANT_CATEGORIES.map((cat) => {
              const count = categoryCounts.get(cat.id)?.total ?? 0;
              const isAct = dashView === 'atlas' && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`js-side-item ${isAct ? 'is-active' : ''}`}
                  onClick={() => {
                    setDashView('atlas');
                    setActiveCategory(cat.id);
                    setVisibleCount(PAGE_SIZE);
                    setSidebarOpen(false);
                  }}
                >
                  <span>
                    {cat.icon} {cat.label}
                  </span>
                  <span className="js-side-badge">{count}</span>
                </button>
              );
            })}

            <span className="js-side-group">GUÍAS Y EMERGENCIAS</span>
            <a href="/urgencias/" className="js-side-item">
              <span>🚨 Protocolo Urgencias</span>
            </a>
            <a href="/seguridad-exterior/" className="js-side-item">
              <span>🏊 Patio y Piscina</span>
            </a>
          </nav>

          <div className="js-side-foot">
            <a href="/apoyar/" className="js-side-item" style={{ marginBottom: '4px' }}>
              <span>♥ Apoyar (Binance Pay)</span>
            </a>
            <a href="/" className="js-side-item">
              <span>← Volver al inicio</span>
            </a>
          </div>
        </aside>

        {/* MAIN SAAS WORKSPACE */}
        <div className="js-main-col">
          {/* TOP WHITE APP BAR */}
          <header className="js-topbar">
            <div className="js-topbar-left">
              <button
                type="button"
                className="js-menu-btn"
                onClick={() => setSidebarOpen(true)}
                aria-label="Abrir categorías y menú"
              >
                ☰
              </button>
              <h1 className="js-topbar-title">{topBarTitle}</h1>
            </div>

            <div className="js-topbar-right">
              <div className="js-member-pills" role="group" aria-label="Perfil de riesgo del hogar">
                {(['perros', 'gatos', 'ninos'] as const).map((m) => {
                  const active = members.includes(m);
                  return (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={active}
                      className={`js-member-btn ${active ? 'is-on' : ''}`}
                      onClick={() => toggleMember(m)}
                    >
                      {m === 'perros' ? '🐶' : m === 'gatos' ? '🐱' : '👶'} {MEMBER_LABELS[m]}
                    </button>
                  );
                })}
              </div>
            </div>
          </header>

          {/* WORKSPACE CANVAS */}
          <main className="js-canvas">
            {/* 1. DARK BOTANICAL HERO BANNER + LIVE CIRCULAR SAFETY GAUGE */}
            <section className="js-hero-card">
              <div>
                <span className="js-hero-kicker mono">
                  ASPCA VERIFICADO · {plants.length} ESPECIES · 10 CATEGORÍAS
                </span>
                <h2 className="js-hero-title">{statusHeadline}</h2>
                <p className="js-hero-sub">
                  Perfil activo: <strong>{members.map((m) => MEMBER_LABELS[m]).join(', ')}</strong>. Explora las 10
                  categorías botánicas o añade plantas de tu hogar para detectar riesgos y sustituirlas al instante.
                </p>
                <div className="js-hero-presets">
                  <button
                    type="button"
                    className="js-preset-btn"
                    onClick={() => setSelectedSlugs(['poto-telefono', 'monstera-costilla-de-adan', 'lirio-asiatico'])}
                  >
                    Ejemplo: Sala con riesgo
                  </button>
                  <button
                    type="button"
                    className="js-preset-btn"
                    onClick={() => setSelectedSlugs(['calathea-orbifolia', 'cinta-mala-madre', 'palma-areca', 'helecho-de-boston'])}
                  >
                    Ejemplo: 100% Pet-Safe
                  </button>
                  <button
                    type="button"
                    className="js-preset-btn"
                    onClick={() => setSelectedSlugs(['cica-palma-sagu', 'adelfa-laurel-de-flor', 'olivo', 'romero'])}
                  >
                    Ejemplo: Patio exterior
                  </button>
                </div>
              </div>

              <div className="js-hero-gauge-box">
                <div className="js-big-ring">
                  <svg viewBox="0 0 72 72" width="84" height="84" aria-hidden="true">
                    <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="6" />
                    <circle
                      cx="36"
                      cy="36"
                      r="30"
                      fill="none"
                      stroke={ringStroke}
                      strokeWidth="6"
                      strokeDasharray={`${ringDash} 188.5`}
                      strokeLinecap="round"
                      transform="rotate(-90 36 36)"
                    />
                  </svg>
                  <div className="js-big-ring-val">
                    <strong>{audit.totalSelected === 0 ? '--' : `${audit.scorePercent}%`}</strong>
                    <span>Seguridad</span>
                  </div>
                </div>
                <div style={{ display: 'grid', gap: '4px', fontSize: '0.82rem', color: '#D1DDD6' }}>
                  <span>✅ Seguras en casa: <strong style={{ color: '#FFFFFF' }}>{audit.safeCount}</strong></span>
                  <span>⚠️ Precaución leve: <strong style={{ color: '#FFFFFF' }}>{audit.cautionCount}</strong></span>
                  <span>🚫 Tóxicas / Graves: <strong style={{ color: '#FCA5A5' }}>{audit.toxicCount + audit.lethalCount}</strong></span>
                </div>
              </div>
            </section>

            {/* 2. 3-CARD EXECUTIVE KPI & CATEGORY DISTRIBUTION ROW */}
            <section className="js-bento-3">
              <article className="js-card js-kpi">
                <div className="js-kpi-head">
                  <span className="js-kpi-title">Atlas ASPCA Verificado</span>
                  <span className="js-kpi-pill mono">10 cat.</span>
                </div>
                <strong className="js-kpi-big">{plants.length} plantas</strong>
                <span className="js-kpi-note">
                  {plants.filter((p) => getWorstSafetyForHousehold(p, members) === 'safe').length} seguras para tu perfil activo
                </span>
              </article>

              <article className="js-card js-kpi">
                <div className="js-kpi-head">
                  <span className="js-kpi-title">Alertas en tu Jardín</span>
                  <span className={`safety-pill is-${audit.flaggedPlants.length > 0 ? 'toxic' : 'safe'}`}>
                    {audit.flaggedPlants.length > 0 ? `${audit.flaggedPlants.length} alertas` : 'Sin riesgo'}
                  </span>
                </div>
                <strong className="js-kpi-big">{selectedPlants.length} guardadas</strong>
                <span className="js-kpi-note">
                  {audit.flaggedPlants.length > 0
                    ? 'Usa los botones de reemplazo seguro a la derecha'
                    : 'Todas tus plantas seleccionadas son seguras'}
                </span>
              </article>

              <article className="js-card js-kpi">
                <div className="js-kpi-head">
                  <span className="js-kpi-title">Top Categorías (clic para filtrar)</span>
                  <span className="js-kpi-pill mono">{activeCategory === 'all' ? 'Todas' : activeCategoryObj?.shortLabel}</span>
                </div>
                <div className="js-vbars">
                  {chartCategories.map((cat) => {
                    const tot = categoryCounts.get(cat.id)?.total ?? 0;
                    const hPct = Math.max(20, Math.round((tot / maxCatTotal) * 100));
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        className={`js-vbar-col ${activeCategory === cat.id ? 'is-selected' : ''}`}
                        title={`${cat.label}: ${tot} plantas`}
                        onClick={() => {
                          setDashView('atlas');
                          setActiveCategory(cat.id);
                          setVisibleCount(PAGE_SIZE);
                        }}
                      >
                        <span className="js-vbar-num mono">{tot}</span>
                        <span className="js-vbar-track">
                          <span className="js-vbar-fill" style={{ height: `${hPct}%` }} />
                        </span>
                        <span className="js-vbar-lbl">{cat.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </article>
            </section>

            {/* 3. CONVERGED WORKSPACE: LEFT = 10-CATEGORY ATLAS, RIGHT = MY GARDEN & SAFE SWAPS */}
            <section className="js-workspace-2">
              <div style={{ display: 'grid', gap: '14px', minWidth: 0 }}>
                {/* Unified Search & Safety Filter Bar */}
                <div className="js-card" style={{ padding: '14px 16px', display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                  <input
                    type="search"
                    className="spotlight-input atlas-search-input"
                    placeholder="Buscar por nombre común, apodo o nombre científico..."
                    aria-label="Buscar en las 130 plantas"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                  />
                  <select
                    aria-label="Filtrar por nivel de seguridad"
                    className="spotlight-input atlas-select"
                    value={filterMode}
                    onChange={(e) => {
                      setFilterMode(e.target.value as 'all' | 'safe' | 'risk');
                      setVisibleCount(PAGE_SIZE);
                    }}
                  >
                    <option value="all">Todas ({filteredCatalog.length})</option>
                    <option value="safe">Solo seguras</option>
                    <option value="risk">Solo con riesgo</option>
                  </select>
                  {(activeCategory !== 'all' || query.trim() || filterMode !== 'all') && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory('all');
                        setQuery('');
                        setFilterMode('all');
                        setDashView('atlas');
                        setVisibleCount(PAGE_SIZE);
                      }}
                      style={{ border: 0, background: 'transparent', color: 'var(--clay)', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
                    >
                      Limpiar ✕
                    </button>
                  )}
                </div>

                {/* Converged Plant Cards Grid */}
                <div className="js-atlas-grid">
                  {visibleCatalog.map((plant) => {
                    const picked = selectedSlugs.includes(plant.slug);
                    const worst: SafetyLevel = getWorstSafetyForHousehold(plant, members);
                    return (
                      <article key={plant.slug} className={`js-plant-tile ${picked ? 'is-picked' : ''}`}>
                        <div className="plant-card-head">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                            {getPlantPhoto(plant.slug) ? (
                              <img
                                src={getPlantPhoto(plant.slug)!.url}
                                alt={plant.commonName}
                                width="44"
                                height="44"
                                loading="lazy"
                                decoding="async"
                                className="js-tile-thumb"
                              />
                            ) : (
                              <BotanicalPlateSvg plant={plant} size={38} />
                            )}
                            <div style={{ minWidth: 0 }}>
                              <strong style={{ display: 'block', fontSize: '0.92rem', color: 'var(--forest)' }}>
                                <a href={`/plantas/${plant.slug}/`} className="plant-title-link">
                                  {plant.commonName}
                                </a>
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

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '6px' }}>
                          <button
                            type="button"
                            className={picked ? 'btn-forest btn-sm' : 'btn-linen btn-sm'}
                            onClick={() => togglePlant(plant.slug)}
                          >
                            {picked ? '✓ En mi jardín' : '+ Añadir'}
                          </button>
                          <a href={`/plantas/${plant.slug}/`} style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--clay)' }}>
                            Ficha →
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {remaining > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', paddingTop: '6px' }}>
                    <button
                      type="button"
                      className="btn-forest btn-sm"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    >
                      Cargar más plantas ({Math.min(PAGE_SIZE, remaining)} de {remaining} restantes) ↓
                    </button>
                    <button
                      type="button"
                      className="btn-linen btn-sm"
                      onClick={() => setVisibleCount(filteredCatalog.length)}
                    >
                      Ver todas ({filteredCatalog.length})
                    </button>
                  </div>
                )}
              </div>

              {/* RIGHT STICKY PANEL: MY GARDEN + SAFE SWAPS */}
              <aside className="js-card js-right-panel" aria-live="polite">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <strong style={{ fontSize: '0.96rem', color: 'var(--forest)' }}>
                    Mi Jardín ({selectedPlants.length})
                  </strong>
                  {selectedPlants.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedSlugs([])}
                      style={{ border: 0, background: 'transparent', color: 'var(--clay)', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Vaciar
                    </button>
                  )}
                </div>

                {selectedPlants.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {selectedPlants.map((sp) => {
                      const lvl = getWorstSafetyForHousehold(sp, members);
                      return (
                        <button
                          key={sp.slug}
                          type="button"
                          className={`selected-tag is-${lvl}`}
                          title="Quitar de mi jardín"
                          onClick={() => togglePlant(sp.slug)}
                        >
                          {sp.commonName} ×
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    Añade plantas desde el Atlas para evaluar tu hogar.
                  </p>
                )}

                {audit.flaggedPlants.length > 0 && (
                  <div style={{ display: 'grid', gap: '10px', borderTop: '1px solid var(--sage-line)', paddingTop: '12px' }}>
                    <strong style={{ fontSize: '0.86rem', color: 'var(--forest)' }}>
                      Reemplazos seguros (1 clic)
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
                            padding: '10px',
                            borderRadius: '12px',
                            background: 'var(--linen)',
                            border: '1px solid var(--sage-line)',
                            display: 'grid',
                            gap: '6px',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                            <strong style={{ fontSize: '0.84rem' }}>{plant.commonName}</strong>
                            <span className={`safety-pill is-${worstLevel}`}>{SAFETY_LABELS[worstLevel]}</span>
                          </div>
                          <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                            Afecta: <strong>{affectedMembers.map((m) => MEMBER_LABELS[m]).join(', ')}</strong>
                          </span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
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
                                  padding: '3px 9px',
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  cursor: 'pointer',
                                }}
                              >
                                Cambiar por {sw.commonName} ↻
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div style={{ borderTop: '1px solid var(--sage-line)', paddingTop: '12px', display: 'grid', gap: '8px' }}>
                  <a href="/urgencias/" className="btn-clay btn-sm" style={{ width: '100%' }}>
                    Protocolo de urgencias →
                  </a>
                  <a href="/seguridad-exterior/" className="btn-linen btn-sm" style={{ width: '100%' }}>
                    Patio, piscina y productos pet-safe
                  </a>
                </div>
              </aside>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
