import { useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../lib/shadcn/tooltip';
import { MapPin } from 'lucide-react';
import { STADIUMS } from '../data/stadiums';

interface Props {
  city: string;
  showIcon?: boolean;
  className?: string;
}

export default function StadiumTooltip({ city, showIcon = false, className }: Props) {
  const stadium = STADIUMS[city];
  const [imgError, setImgError] = useState(false);

  if (!stadium) {
    return (
      <span className={className}>
        {showIcon && <MapPin className="w-3.5 h-3.5 shrink-0 inline mr-1" />}
        {city}
      </span>
    );
  }

  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className={`cursor-help underline decoration-dotted underline-offset-2 decoration-muted-foreground/50 ${className ?? ''}`}
          >
            {showIcon && <MapPin className="w-3.5 h-3.5 shrink-0 inline mr-1" />}
            {city}
          </span>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          className="p-0 overflow-hidden border border-border rounded-xl shadow-lg w-64 bg-popover"
        >
          {/* Stadium image */}
          {!imgError ? (
            <img
              src={stadium.imageUrl}
              alt={stadium.name}
              className="w-full h-36 object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-28 bg-muted flex items-center justify-center">
              <span className="text-4xl">🏟️</span>
            </div>
          )}

          {/* Info */}
          <div className="px-3 py-2.5">
            <p className="text-sm font-bold text-popover-foreground leading-tight">{stadium.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5">
              <MapPin className="w-3 h-3 shrink-0" />
              {city} · {stadium.capacity} Plätze
            </p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
