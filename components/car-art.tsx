'use client';
import { useId, useState } from 'react';
import type { Damage } from '@/lib/types';
import { CarImage } from './vehicle-identity';
import type { Vehicle } from '@/lib/types';

/* Yükleme göstergeleri. Araç görselleri modele özel illüstrasyonlardan gelir (vehicle-identity). */

/** Yolda giden araç: yapay zekâ beklerken ve kısa işlemlerde. */
export function RoadLoader({ label, vehicle }: { label?: string; vehicle?: Pick<Vehicle, 'brand' | 'model' | 'year'> }) {
  return <div className="road" role="status" aria-live="polite">
    <div className="road-car"><CarImage vehicle={vehicle ?? { brand: 'Volkswagen', model: 'Golf', year: 2022 }} eager swatch={false} /></div>
    <div className="road-lines" aria-hidden="true" />
    {label && <span>{label}</span>}
  </div>;
}


const damageZones = [
  { id: 'Ön tampon', d: 'M83 46Q130 27 177 46L180 65H80Z', x: 130, y: 52 },
  { id: 'Kaput', d: 'M83 69H177L181 111Q130 98 79 111Z', x: 130, y: 88 },
  { id: 'Ön cam', d: 'M81 116Q130 103 179 116L166 143H94Z', x: 130, y: 128 },
  { id: 'Tavan', d: 'M94 148Q130 144 166 148L165 229Q130 233 95 229Z', x: 130, y: 187 },
  { id: 'Arka cam', d: 'M94 236H166L179 260Q130 272 81 260Z', x: 130, y: 249 },
  { id: 'Bagaj', d: 'M80 266Q130 279 180 266L177 299H83Z', x: 130, y: 286 },
  { id: 'Arka tampon', d: 'M83 304H177L174 321Q130 339 86 321Z', x: 130, y: 317 },
  { id: 'Sol ön çamurluk', d: 'M61 73 78 65 75 117 59 136 53 124V93Z', x: 63, y: 103 },
  { id: 'Sol ön kapı', d: 'M60 143 77 123 90 148V187H59Z', x: 74, y: 163 },
  { id: 'Sol arka kapı', d: 'M59 192H90V232L77 256 60 237Z', x: 74, y: 213 },
  { id: 'Sol arka çamurluk', d: 'M59 244 76 264 79 301 63 295 53 275Z', x: 64, y: 277 },
  { id: 'Sağ ön çamurluk', d: 'M199 73 182 65 185 117 201 136 207 124V93Z', x: 197, y: 103 },
  { id: 'Sağ ön kapı', d: 'M200 143 183 123 170 148V187H201Z', x: 186, y: 163 },
  { id: 'Sağ arka kapı', d: 'M201 192H170V232L183 256 200 237Z', x: 186, y: 213 },
  { id: 'Sağ arka çamurluk', d: 'M201 244 184 264 181 301 197 295 207 275Z', x: 196, y: 277 },
];

/** Bölge kimlikleri mevcut kabul kayıtlarıyla birebir uyumludur. */
export function DamageMap({ damages, onToggle, readOnly }: { damages: Damage[]; onToggle?: (area: string) => void; readOnly?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const hint = useId();
  const paint = `${hint}-paint`;
  const glass = `${hint}-glass`;
  const interactive = !readOnly && !!onToggle;
  const byArea = new Map(damages.map(d => [d.area, d]));
  const count = damageZones.filter(z => byArea.has(z.id)).length;
  const activeDamage = active ? byArea.get(active) : undefined;
  return <div className="heb-damage">
    <div className="heb-damage-heading"><strong>Kaporta haritası</strong><span>{count ? `${count} hasarlı bölge` : 'Hasar işaretlenmedi'}</span></div>
    <div className="heb-damage-stage">
      <p id={hint}>{interactive ? 'Hasarı işaretlemek için bir bölge seçin.' : 'Üstten görünüm · yönler sürücüye göre'}</p>
      <svg viewBox="0 0 260 360" className="heb-damage-map" role={interactive ? 'group' : 'img'} aria-label={`Araç hasar bölgeleri. ${count} hasarlı bölge.`} aria-describedby={hint}>
        <defs>
          <linearGradient id={paint} x2="1" y2=".45">
            <stop stopColor="#899bad" /><stop offset=".22" stopColor="#dce7f0" />
            <stop offset=".48" stopColor="#f3f7fb" /><stop offset=".76" stopColor="#b5c6d7" /><stop offset="1" stopColor="#8c9fb2" />
          </linearGradient>
          <linearGradient id={glass} x2=".85" y2="1">
            <stop stopColor="#273c54" /><stop offset=".55" stopColor="#516e8b" /><stop offset="1" stopColor="#213449" />
          </linearGradient>
        </defs>
        <g aria-hidden="true">
          <text x="130" y="17" textAnchor="middle" className="heb-damage-direction">↑ ÖN</text>
          <text x="130" y="354" textAnchor="middle" className="heb-damage-direction">ARKA</text>
          <text x="20" y="190" textAnchor="middle" className="heb-damage-direction">SOL</text>
          <text x="240" y="190" textAnchor="middle" className="heb-damage-direction">SAĞ</text>
          <g className="heb-damage-silhouette">
            {[85, 251].flatMap(y => [46, 200].map(x => <rect key={`${x}-${y}`} x={x} y={y} width="14" height="44" rx="5" fill="#273545" />))}
            <path d="M82 40Q130 23 178 40C199 49 211 80 211 109L207 158V232L211 269Q209 303 183 325Q130 346 77 325Q51 303 49 269L53 232V158L49 109C49 80 61 49 82 40Z" fill={`url(#${paint})`} stroke="#6c8094" strokeWidth="1.5" />
            <path d="M59 130Q44 128 40 139Q40 145 56 144L62 138ZM201 130Q216 128 220 139Q220 145 204 144L198 138Z" fill={`url(#${paint})`} stroke="#6c8094" />
          </g>
        </g>
        {damageZones.map(z => {
          const damage = byArea.get(z.id);
          const marked = !!damage;
          const finish = z.id.endsWith('cam') || z.id.endsWith('kapı') ? glass : paint;
          return <path key={z.id} d={z.d} fill={`url(#${finish})`} className={`heb-damage-zone ${marked ? 'is-marked' : ''} ${active === z.id ? 'is-active' : ''}`}
            role={interactive ? 'button' : undefined} tabIndex={interactive ? 0 : undefined} aria-label={`${z.id}${damage ? ` · ${damage.kind}` : ''}`} aria-pressed={interactive ? marked : undefined}
            onMouseEnter={() => setActive(z.id)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(z.id)} onBlur={() => setActive(null)}
            onClick={() => interactive && onToggle(z.id)} onKeyDown={e => { if (interactive && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onToggle(z.id) } }}><title>{z.id}</title></path>;
        })}
        <g className="heb-damage-details" aria-hidden="true">
          <path d="M76 52Q63 58 57 78L76 68ZM184 52Q197 58 203 78L184 68Z" fill="#e8faff" stroke="#719cb2" />
          <path d="M59 280L78 293L80 306Q67 299 59 280ZM201 280L182 293L180 306Q193 299 201 280Z" fill="#be4654" stroke="#843344" />
          <path d="M89 72L87 104M171 72L173 104M101 156L101 222M159 156L159 222M96 137H164M98 242H162" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" />
          <path d="M63 143L61 185H68V135ZM61 194L63 235L69 244V194ZM197 143L199 185H192V135ZM199 194L197 235L191 244V194Z" fill={`url(#${paint})`} />
          <path d="M64 173V181M64 198V206M196 173V181M196 198V206M113 61H147M113 317H147" stroke="#455a70" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g className="heb-damage-details" aria-hidden="true">
          {damageZones.filter(z => byArea.has(z.id)).map(z => <g key={z.id} transform={`translate(${z.x} ${z.y})`} className="heb-damage-pin">
            <circle r="9" /><path d="m-3.5 0 2.5 2.5 4.5-5" />
          </g>)}
        </g>
      </svg>
      <div className="heb-damage-current">
        {active ? <><strong>{active}</strong>{activeDamage && <span>{activeDamage.kind}</span>}</> : <span><i aria-hidden="true" /> Hasarlı bölge</span>}
      </div>
    </div>
    {interactive && <details className="heb-damage-picker">
      <summary>Bölge listesinden seç</summary>
      <div className="heb-damage-options">{damageZones.map(z => {
        const marked = byArea.has(z.id);
        return <button key={z.id} type="button" aria-pressed={marked} onClick={() => onToggle(z.id)} onMouseEnter={() => setActive(z.id)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(z.id)} onBlur={() => setActive(null)}><span aria-hidden="true">{marked ? '✓' : '○'}</span>{z.id}</button>;
      })}</div>
    </details>}
  </div>;
}
