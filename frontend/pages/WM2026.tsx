import { useState, useMemo, useCallback } from 'react';
import { Star, RotateCcw, Search } from 'lucide-react';
import { nikeEmoji, getManufacturer, ALL_MANUFACTURERS, MANUFACTURER_COLORS, type Manufacturer } from './data/manufacturers';
import StadiumTooltip from './ui/StadiumTooltip';
import { CAPTAINS } from './data/captains';
import PaniniCard from './ui/PaniniCard';
import { MATCHES, uniqueValues, normalize, type Match } from './data/matches';
import { splitTeams, getFlag, phaseBadgeClass } from './data/flags';
import MatchCard from './ui/MatchCard';

type View = 'cards' | 'table' | 'captains';

function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('wm2026Favorites') ?? '[]') as number[]);
    } catch {
      return new Set();
    }
  });

  const toggle = useCallback((nr: number) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(nr)) next.delete(nr);
      else next.add(nr);
      localStorage.setItem('wm2026Favorites', JSON.stringify([...next]));
      return next;
    });
  }, []);

  return { favorites, toggle };
}

function SenderBadge({ label }: { label: string }) {
  const isFree = label === 'ARD' || label === 'ZDF';
  const isMagenta = label === 'MagentaTV';
  const cls = isFree
    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
    : isMagenta
    ? 'bg-pink-200 text-pink-800 dark:bg-pink-900/50 dark:text-pink-300'
    : 'bg-muted text-muted-foreground';
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${cls}`}>
      {label}
    </span>
  );
}

function TeamWithFlag({ name }: { name: string }) {
  const flag = getFlag(name);
  return (
    <span className="inline-flex items-center gap-1.5">
      {flag && <span role="img" aria-label={name} className="text-base leading-none">{flag}</span>}
      {name}{nikeEmoji(name)}
    </span>
  );
}

function BegegnungCell({ begegnung }: { begegnung: string }) {
  const [t1, t2] = splitTeams(begegnung);
  if (!t2) return <span className="font-bold">{begegnung}</span>;
  return (
    <span className="inline-flex items-center gap-2 flex-wrap font-bold">
      <TeamWithFlag name={t1} />
      <span className="text-muted-foreground font-normal text-xs">vs</span>
      <TeamWithFlag name={t2} />
    </span>
  );
}

function TableView({
  matches,
  favorites,
  onToggle,
}: {
  matches: Match[];
  favorites: Set<number>;
  onToggle: (nr: number) => void;
}) {
  if (!matches.length) {
    return (
      <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-2xl">
        Keine Spiele gefunden.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-border rounded-2xl bg-card shadow-sm mb-12">
      <table className="w-full border-collapse" style={{ minWidth: 860 }}>
        <thead>
          <tr>
            {['Nr.', 'Datum', 'Zeit', 'Phase', 'Begegnung', 'Spielort', 'Sender', '★'].map(h => (
              <th
                key={h}
                className="px-3 py-3 text-left text-xs font-bold uppercase tracking-widest border-b border-border bg-muted text-muted-foreground"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matches.map(m => {
            const fav = favorites.has(m.nr);
            return (
              <tr key={m.nr} className="hover:bg-muted/40 transition-colors group">
                <td className="px-3 py-2.5 border-b border-border text-sm text-muted-foreground">{m.nr}</td>
                <td className="px-3 py-2.5 border-b border-border text-sm whitespace-nowrap">{m.datum}</td>
                <td className="px-3 py-2.5 border-b border-border text-sm font-black tabular-nums">{m.zeit}</td>
                <td className="px-3 py-2.5 border-b border-border">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${phaseBadgeClass(m.phase)}`}>
                    {m.phase}
                  </span>
                </td>
                <td className="px-3 py-2.5 border-b border-border text-sm">
                  <BegegnungCell begegnung={m.begegnung} />
                </td>
                <td className="px-3 py-2.5 border-b border-border text-sm">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <StadiumTooltip city={m.spielort} showIcon />
                  </span>
                </td>
                <td className="px-3 py-2.5 border-b border-border">
                  <div className="flex flex-wrap gap-1">
                    {m.sender.split(',').map(s => s.trim()).map(s => (
                      <SenderBadge key={s} label={s} />
                    ))}
                  </div>
                </td>
                <td className="px-3 py-2.5 border-b border-border">
                  <button
                    type="button"
                    onClick={() => onToggle(m.nr)}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                      fav
                        ? 'bg-foreground text-background border-foreground'
                        : 'bg-background border-border text-muted-foreground hover:text-foreground hover:border-foreground'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5" fill={fav ? 'currentColor' : 'none'} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function WM2026() {
  const [query, setQuery] = useState('');
  const [phase, setPhase] = useState('all');
  const [sender, setSender] = useState('all');
  const [ausruester, setAusruester] = useState<'all' | Manufacturer>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [view, setView] = useState<View>('cards');
  const [paniniCountry, setPaniniCountry] = useState<string | null>(null);
  const { favorites, toggle } = useFavorites();

  const phases = useMemo(() => uniqueValues(m => [m.phase]), []);
  const senders = useMemo(() => uniqueValues(m => m.sender.split(',').map(s => s.trim())), []);

  const filtered = useMemo(() => {
    const q = normalize(query);
    return MATCHES.filter(m => {
      const haystack = normalize(
        `${m.nr} ${m.datum} ${m.zeit} ${m.phase} ${m.begegnung} ${m.spielort} ${m.sender}`,
      );
      // manufacturer filter: match if either team uses the selected maker
      let manufacturerMatch = true;
      if (ausruester !== 'all') {
        const [t1, t2] = splitTeams(m.begegnung);
        const hasTeam = getManufacturer(t1) === ausruester || (t2 ? getManufacturer(t2) === ausruester : false);
        manufacturerMatch = hasTeam;
      }
      return (
        (!q || haystack.includes(q)) &&
        (phase === 'all' || m.phase === phase) &&
        (sender === 'all' || m.sender.split(',').map(s => s.trim()).includes(sender)) &&
        manufacturerMatch &&
        (!favoritesOnly || favorites.has(m.nr))
      );
    });
  }, [query, phase, sender, ausruester, favoritesOnly, favorites]);

  function reset() {
    setQuery('');
    setPhase('all');
    setSender('all');
    setAusruester('all');
    setFavoritesOnly(false);
  }

  const groupedByDate = useMemo(() => {
    const groups: { date: string; matches: Match[] }[] = [];
    for (const m of filtered) {
      const last = groups[groups.length - 1];
      if (last && last.date === m.datum) {
        last.matches.push(m);
      } else {
        groups.push({ date: m.datum, matches: [m] });
      }
    }
    return groups;
  }, [filtered]);

  const selectCls =
    'w-full border border-border rounded-xl px-3 py-2.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring';

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Gradient top accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-red-500 via-amber-400 to-green-500" />

      {/* Hero */}
      <header className="px-5 pt-12 pb-8 max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-3xl">⚽</span>
          <p className="text-xs font-black tracking-widest uppercase text-muted-foreground">
            FIFA WM 2026 · USA · Kanada · Mexiko
          </p>
        </div>
        <h1 className="text-5xl sm:text-7xl font-black tracking-tighter leading-none mb-4">
          Alle 104 Spiele<br />im Überblick
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mb-6">
          Chronologischer Spielplan mit Anstoßzeiten in deutscher Zeit, Spielorten und übertragenden Sendern.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap gap-2.5">
          {[
            { label: 'Spiele gesamt', value: MATCHES.length, emoji: '📋' },
            { label: 'angezeigt', value: filtered.length, emoji: '👁' },
            { label: 'Favoriten', value: favorites.size, emoji: '⭐' },
          ].map(s => (
            <span
              key={s.label}
              className="flex items-center gap-2 border border-border rounded-full px-4 py-2 text-sm bg-card shadow-sm"
            >
              <span>{s.emoji}</span>
              <strong>{s.value}</strong>
              <span className="text-muted-foreground">{s.label}</span>
            </span>
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 pb-16">
        {/* Toolbar */}
        <div className="sticky top-3 z-10 mb-5 bg-card/95 backdrop-blur border border-border rounded-2xl p-4 shadow-md flex flex-col gap-3">
          {/* Row 1: Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Team, Stadt, Spielnummer …"
              className="w-full border border-border rounded-xl pl-9 pr-3 py-2.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Row 2: filters + actions */}
          <div className="flex flex-wrap gap-2">
            {/* Phase filter */}
            <select value={phase} onChange={e => setPhase(e.target.value)} className={`${selectCls} flex-1 min-w-[130px]`}>
              <option value="all">Alle Phasen</option>
              {phases.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>

            {/* Sender filter */}
            <select value={sender} onChange={e => setSender(e.target.value)} className={`${selectCls} flex-1 min-w-[130px]`}>
              <option value="all">Alle Sender</option>
              {senders.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            {/* Ausrüster filter */}
            <select
              value={ausruester}
              onChange={e => setAusruester(e.target.value as 'all' | Manufacturer)}
              className={`${selectCls} flex-1 min-w-[130px]`}
            >
              <option value="all">Alle Ausrüster</option>
              {ALL_MANUFACTURERS.map(m => (
                <option key={m} value={m}>
                  {m === 'Nike' ? '💩 Nike' : m}
                </option>
              ))}
            </select>

            {/* Favorites only */}
            <label className="flex items-center gap-2 text-sm font-bold text-muted-foreground cursor-pointer whitespace-nowrap select-none px-1">
              <input
                type="checkbox"
                checked={favoritesOnly}
                onChange={e => setFavoritesOnly(e.target.checked)}
                className="w-4 h-4 accent-foreground"
              />
              Nur Favoriten
            </label>

            {/* Reset */}
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-1.5 border border-border rounded-xl px-3 py-2.5 text-sm font-bold bg-background hover:bg-muted transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Zurücksetzen
            </button>
          </div>

          {/* Ausrüster legend */}
          {ausruester !== 'all' && (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-muted-foreground">Gefiltert nach Ausrüster:</span>
              <span className={`px-2 py-0.5 rounded-full font-bold ${MANUFACTURER_COLORS[ausruester]}`}>
                {ausruester === 'Nike' ? '💩 Nike' : ausruester}
              </span>
            </div>
          )}
        </div>

        {/* Hint */}
        <div className="mb-5 px-4 py-3 border border-border rounded-xl text-sm text-muted-foreground bg-card flex gap-2">
          <span>ℹ️</span>
          <span>
            <strong className="text-foreground">Hinweis:</strong> MagentaTV ist bei allen Spielen enthalten; Free-TV-Zuordnungen können sich bis zum Turnier noch ändern.
          </span>
        </div>

        {/* View switch */}
        <div className="flex gap-2 mb-5">
          {(['cards', 'table', 'captains'] as View[]).map(v => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-xl border text-sm font-bold cursor-pointer transition-colors ${
                view === v
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-background text-foreground border-border hover:bg-muted'
              }`}
            >
              {v === 'cards' ? '🃏 Karten' : v === 'table' ? '📊 Tabelle' : '🧢 Kapitäne'}
            </button>
          ))}
        </div>

        {/* Cards view */}
        {view === 'cards' && (
          <div>
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground border border-dashed border-border rounded-2xl">
                <p className="text-4xl mb-3">🔍</p>
                <p className="font-bold text-lg">Keine Spiele gefunden</p>
                <p className="text-sm mt-1">Filter anpassen oder zurücksetzen.</p>
              </div>
            ) : (
              groupedByDate.map(group => (
                <div key={group.date}>
                  {/* Date separator */}
                  <div className="flex items-center gap-3 mt-8 mb-3">
                    <div className="h-px flex-1 bg-border" />
                    <span className="text-xs font-black uppercase tracking-widest text-muted-foreground px-2 bg-background">
                      {group.date}
                    </span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {group.matches.map(m => (
                      <MatchCard
                        key={m.nr}
                        match={m}
                        isFavorite={favorites.has(m.nr)}
                        onToggleFavorite={toggle}
                      />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Table view */}
        {view === 'table' && (
          <TableView matches={filtered} favorites={favorites} onToggle={toggle} />
        )}

        {/* Captains view */}
        {view === 'captains' && (
          <div>
            <p className="text-sm text-muted-foreground mb-5">
              Klick auf ein Land, um das Panini-Bild des Spielführers zu sehen.
            </p>
            <div className="flex flex-wrap gap-2">
              {Object.keys(CAPTAINS).map(country => (
                <button
                  key={country}
                  type="button"
                  onClick={() => setPaniniCountry(country)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card text-sm font-bold hover:bg-muted hover:border-foreground/30 transition-colors cursor-pointer shadow-sm"
                >
                  <TeamWithFlag name={country} />
                </button>
              ))}
            </div>
            <PaniniCard country={paniniCountry} onClose={() => setPaniniCountry(null)} />
          </div>
        )}
      </main>

      <footer className="text-center text-sm text-muted-foreground pb-10 flex flex-col items-center gap-1">
        <span className="text-xl">⚽</span>
        <span>WM 2026 Spielplan · Alle Zeiten in deutscher Zeit (MESZ) · Läuft komplett lokal im Browser.</span>
      </footer>
    </div>
  );
}
