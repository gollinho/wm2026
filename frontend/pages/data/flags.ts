export const FLAGS: Record<string, string> = {
  'Mexiko': '🇲🇽',
  'Südafrika': '🇿🇦',
  'Südkorea': '🇰🇷',
  'Tschechien': '🇨🇿',
  'Kanada': '🇨🇦',
  'Bosnien-Herzegowina': '🇧🇦',
  'USA': '🇺🇸',
  'Paraguay': '🇵🇾',
  'Katar': '🇶🇦',
  'Schweiz': '🇨🇭',
  'Brasilien': '🇧🇷',
  'Marokko': '🇲🇦',
  'Haiti': '🇭🇹',
  'Schottland': '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  'Australien': '🇦🇺',
  'Türkei': '🇹🇷',
  'Deutschland': '🇩🇪',
  'Curaçao': '🇨🇼',
  'Niederlande': '🇳🇱',
  'Japan': '🇯🇵',
  'Elfenbeinküste': '🇨🇮',
  'Ecuador': '🇪🇨',
  'Schweden': '🇸🇪',
  'Tunesien': '🇹🇳',
  'Spanien': '🇪🇸',
  'Kap Verde': '🇨🇻',
  'Belgien': '🇧🇪',
  'Ägypten': '🇪🇬',
  'Saudi-Arabien': '🇸🇦',
  'Uruguay': '🇺🇾',
  'Iran': '🇮🇷',
  'Neuseeland': '🇳🇿',
  'Frankreich': '🇫🇷',
  'Senegal': '🇸🇳',
  'Irak': '🇮🇶',
  'Norwegen': '🇳🇴',
  'Argentinien': '🇦🇷',
  'Algerien': '🇩🇿',
  'Österreich': '🇦🇹',
  'Jordanien': '🇯🇴',
  'Portugal': '🇵🇹',
  'DR Kongo': '🇨🇩',
  'England': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  'Kroatien': '🇭🇷',
  'Ghana': '🇬🇭',
  'Panama': '🇵🇦',
  'Usbekistan': '🇺🇿',
  'Kolumbien': '🇨🇴',
};

export function getFlag(name: string): string {
  return FLAGS[name.trim()] ?? '';
}

/** Split "Team A vs. Team B" into [teamA, teamB]. Returns the full string as teamA if no " vs. " found. */
export function splitTeams(begegnung: string): [string, string] {
  const idx = begegnung.indexOf(' vs. ');
  if (idx === -1) return [begegnung, ''];
  return [begegnung.slice(0, idx), begegnung.slice(idx + 5)];
}

/** Phase → Tailwind color classes for the badge */
export function phaseBadgeClass(phase: string): string {
  if (phase === 'Finale') return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300 ring-1 ring-yellow-300 dark:ring-yellow-700';
  if (phase === 'Halbfinale') return 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300';
  if (phase === 'Viertelfinale') return 'bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-300';
  if (phase === 'Achtelfinale') return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300';
  if (phase === 'Sechzehntelfinale') return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300';
  if (phase === 'Spiel um Platz 3') return 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300';

  // Groups: cycle through colors A–L
  const group = phase.replace('Gruppe ', '');
  const colors: Record<string, string> = {
    A: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
    B: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
    C: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
    D: 'bg-lime-100 text-lime-800 dark:bg-lime-900/40 dark:text-lime-300',
    E: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
    F: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300',
    G: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
    H: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300',
    I: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
    J: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/40 dark:text-fuchsia-300',
    K: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
    L: 'bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-300',
  };
  return colors[group] ?? 'bg-muted text-muted-foreground';
}
