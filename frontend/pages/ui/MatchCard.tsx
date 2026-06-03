import { Tv, Star } from 'lucide-react';
import { Match } from '../data/matches';
import { splitTeams, getFlag, phaseBadgeClass } from '../data/flags';
import { nikeEmoji } from '../data/manufacturers';
import StadiumTooltip from './StadiumTooltip';

interface Props {
  match: Match;
  isFavorite: boolean;
  onToggleFavorite: (nr: number) => void;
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

function TeamBlock({ name, flag }: { name: string; flag: string }) {
  return (
    <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
      {flag ? (
        <span className="text-4xl leading-none select-none" role="img" aria-label={name}>
          {flag}
        </span>
      ) : (
        <span className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs font-bold">?</span>
      )}
      <span className="text-sm font-bold text-center leading-tight max-w-[100px] sm:max-w-[140px] break-words">
        {name}{nikeEmoji(name)}
      </span>
    </div>
  );
}

export default function MatchCard({ match, isFavorite, onToggleFavorite }: Props) {
  const [team1, team2] = splitTeams(match.begegnung);
  const flag1 = getFlag(team1);
  const flag2 = getFlag(team2);
  const isKnockout = !team2 || team1.startsWith('Sieger') || team1.startsWith('Verlierer') || team1.startsWith('1.') || team1.startsWith('2.');

  return (
    <article className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      {/* Top bar: phase badge + match nr + favorite */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2 gap-2 border-b border-border/60">
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide ${phaseBadgeClass(match.phase)}`}>
          {match.phase}
        </span>
        <div className="flex items-center gap-3 ml-auto">
          <span className="text-xs text-muted-foreground font-medium">Sp.&nbsp;{match.nr}</span>
          <button
            type="button"
            title="Favorit"
            onClick={() => onToggleFavorite(match.nr)}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-foreground text-background border-foreground'
                : 'bg-background border-border text-muted-foreground hover:border-foreground hover:text-foreground'
            }`}
          >
            <Star className="w-3.5 h-3.5" fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Teams */}
      <div className="px-4 py-4">
        {isKnockout ? (
          <div className="text-center">
            <p className="text-base font-bold text-foreground leading-tight">{match.begegnung}</p>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <TeamBlock name={team1} flag={flag1} />
            <div className="flex flex-col items-center gap-1 px-2">
              <span className="text-xl font-black tracking-tight text-foreground">{match.zeit}</span>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">vs</span>
            </div>
            <TeamBlock name={team2} flag={flag2} />
          </div>
        )}
        {isKnockout && (
          <p className="text-center text-2xl font-black mt-1">{match.zeit}</p>
        )}
      </div>

      {/* Footer: location + senders */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-4 pb-3 border-t border-border/60 pt-2">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <StadiumTooltip city={match.spielort} showIcon />
        </span>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Tv className="w-3.5 h-3.5 shrink-0" />
          <span className="flex flex-wrap gap-1">
            {match.sender.split(',').map(s => s.trim()).map(s => (
              <SenderBadge key={s} label={s} />
            ))}
          </span>
        </span>
      </div>
    </article>
  );
}
