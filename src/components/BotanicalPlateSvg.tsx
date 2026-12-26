import React from 'react';
import type { PlantProfile } from '../types/plant';

type SilhouetteKind = 'lily' | 'palm' | 'aroid' | 'succulent' | 'fern' | 'orchid' | 'herb' | 'shrub';

function resolveSilhouette(plant: PlantProfile): SilhouetteKind {
  const s = `${plant.slug} ${plant.family} ${plant.scientificName}`.toLowerCase();
  if (s.includes('lirio') || s.includes('tulip') || s.includes('lilium') || s.includes('ciclamen') || s.includes('anturio')) return 'lily';
  if (s.includes('palma') || s.includes('cica') || s.includes('cycas') || s.includes('bambu') || s.includes('areca') || s.includes('arecaceae')) return 'palm';
  if (s.includes('aloe') || s.includes('lengua') || s.includes('haworthia') || s.includes('cola-de-burro') || s.includes('sedum') || s.includes('zamioculca')) return 'succulent';
  if (s.includes('helecho') || s.includes('nephrolepis')) return 'fern';
  if (s.includes('orquidea') || s.includes('violeta') || s.includes('gerbera') || s.includes('rosa') || s.includes('hortensia') || s.includes('azalea') || s.includes('adelfa') || s.includes('pascua') || s.includes('bromelia')) return 'orchid';
  if (s.includes('albahaca') || s.includes('romero') || s.includes('hierbabuena') || s.includes('menta')) return 'herb';
  if (s.includes('monstera') || s.includes('poto') || s.includes('alocasia') || s.includes('filodendro') || s.includes('difenbaquia') || s.includes('calathea') || s.includes('maranta') || s.includes('peperomia') || s.includes('hiedra')) return 'aroid';
  return 'shrub';
}

interface BotanicalPlateSvgProps {
  readonly plant: PlantProfile;
  readonly size?: number;
}

export default function BotanicalPlateSvg({ plant, size = 46 }: BotanicalPlateSvgProps) {
  const kind = resolveSilhouette(plant);
  const accent = plant.leafAccent || '#2F6B4B';

  return (
    <span
      className="botanical-plate"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `${accent}16`,
        borderColor: `${accent}3A`,
        color: accent,
      }}
      aria-hidden="true"
    >
      <svg width={Math.round(size * 0.62)} height={Math.round(size * 0.62)} viewBox="0 0 32 32" fill="none">
        {kind === 'lily' && (
          <>
            <path d="M16 28V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 15C11 14 7 10 8 5C13 5 16 9 16 15Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.6" />
            <path d="M16 15C21 14 25 10 24 5C19 5 16 9 16 15Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.6" />
            <path d="M16 15C13 10 14 5 16 3C18 5 19 10 16 15Z" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="16" cy="9" r="1.4" fill="#C85A32" />
          </>
        )}
        {kind === 'palm' && (
          <>
            <path d="M16 28C16 21 16 15 16 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 14C11 11 7 11 4 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M16 14C21 11 25 11 28 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M16 19C11 17 7 18 5 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M16 19C21 17 25 18 27 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M16 10C12 6 9 5 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M16 10C20 6 23 5 26 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {kind === 'succulent' && (
          <>
            <path d="M16 27L12 10L16 4L20 10L16 27Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M14 27L6 14L8 9L14 18" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M18 27L26 14L24 9L18 18" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          </>
        )}
        {kind === 'fern' && (
          <>
            <path d="M16 28C16 20 16 12 16 4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M16 9L10 7M16 9L22 7M16 14L8 12M16 14L24 12M16 19L9 17M16 19L23 17M16 24L11 22M16 24L21 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {kind === 'orchid' && (
          <>
            <path d="M16 28V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="16" cy="11" r="3" fill="#C85A32" fillOpacity="0.85" />
            <ellipse cx="16" cy="6" rx="3.2" ry="3.5" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="10.5" cy="11" rx="3.5" ry="3" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="21.5" cy="11" rx="3.5" ry="3" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="16" cy="16" rx="3.2" ry="3.2" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.5" />
          </>
        )}
        {kind === 'herb' && (
          <>
            <path d="M16 28V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M16 12C11 11 8 8 9 5C13 5 16 8 16 12Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M16 15C21 14 24 11 23 8C19 8 16 11 16 15Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M16 21C11 20 8 17 9 14C13 14 16 17 16 21Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M16 23C21 22 24 19 23 16C19 16 16 19 16 23Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.5" />
          </>
        )}
        {(kind === 'aroid' || kind === 'shrub') && (
          <>
            <path d="M16 4C9.5 6.5 6.5 13 7.5 19.5C8.4 24.5 12 26.8 16 27.5C20 26.8 23.6 24.5 24.5 19.5C25.5 13 22.5 6.5 16 4Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.7" />
            <path d="M16 8V27.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M16 14L21.5 11.5M16 19L10.5 16.5M16 22.5L21 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}
      </svg>
    </span>
  );
}
