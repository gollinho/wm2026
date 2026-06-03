import { Dialog, DialogContent } from '../../lib/shadcn/dialog';
import { getFlag } from '../data/flags';
import { CAPTAINS } from '../data/captains';

interface Props {
  country: string | null;
  onClose: () => void;
}

function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
}

export default function PaniniCard({ country, onClose }: Props) {
  const open = country !== null;
  const captain = country ? CAPTAINS[country] : null;
  const flag = country ? getFlag(country) : '';

  return (
    <Dialog open={open} onOpenChange={open => { if (!open) onClose(); }}>
      <DialogContent
        className="p-0 border-0 bg-transparent shadow-none max-w-xs w-full flex items-center justify-center"
        style={{ boxShadow: 'none' }}
      >
        {captain && country && (
          <div
            className="relative select-none overflow-hidden"
            style={{
              width: 280,
              height: 400,
              borderRadius: 16,
              boxShadow: '0 0 0 3px #e2c554, 0 0 0 6px #a0832a, 0 8px 40px rgba(0,0,0,0.55)',
              fontFamily: "'Arial Black', Arial, sans-serif",
              background: '#fff',
            }}
          >
            {/* Glossy shine overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 10,
                borderRadius: 16,
                pointerEvents: 'none',
                background:
                  'linear-gradient(130deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0) 100%)',
              }}
            />

            {/* Top header band */}
            <div
              style={{
                background: 'linear-gradient(90deg, #c8a415 0%, #f5df7a 40%, #e2c554 60%, #a0832a 100%)',
                padding: '6px 10px 5px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 9, fontWeight: 900, letterSpacing: 2, color: '#3a2800', textTransform: 'uppercase' }}>
                Panini
              </span>
              <span style={{ fontSize: 9, fontWeight: 900, letterSpacing: 1, color: '#3a2800', textTransform: 'uppercase' }}>
                FIFA WM 2026™
              </span>
            </div>

            {/* Country stripe */}
            <div
              style={{
                background: `linear-gradient(135deg, ${captain.primaryColor} 0%, ${captain.secondaryColor} 100%)`,
                padding: '5px 12px 4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: 1.5,
                  color: captain.textOnPrimary,
                  textTransform: 'uppercase',
                  textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                }}
              >
                {country}
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: captain.textOnPrimary,
                  opacity: 0.8,
                  textShadow: '0 1px 2px rgba(0,0,0,0.4)',
                }}
              >
                #{captain.stickerNr}
              </span>
            </div>

            {/* Photo zone */}
            <div
              style={{
                position: 'relative',
                height: 218,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `radial-gradient(ellipse at 50% 40%, rgba(${hexToRgb(captain.secondaryColor === '#FFFFFF' ? captain.primaryColor : captain.secondaryColor)}, 0.18) 0%, rgba(${hexToRgb(captain.primaryColor)}, 0.55) 70%, rgba(${hexToRgb(captain.primaryColor)}, 0.85) 100%)`,
                overflow: 'hidden',
              }}
            >
              {/* Background pattern dots */}
              <svg
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.08 }}
                xmlns="http://www.w3.org/2000/svg"
              >
                <pattern id="dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="4" cy="4" r="1.5" fill="white" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#dots)" />
              </svg>

              {/* Circular flag backdrop */}
              <div
                style={{
                  width: 150,
                  height: 150,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0.15) 100%)`,
                  border: `4px solid rgba(255,255,255,0.35)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <span style={{ fontSize: 80, lineHeight: 1, filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))' }}>
                  {flag}
                </span>
              </div>

              {/* Position badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 10,
                  right: 12,
                  background: 'rgba(0,0,0,0.55)',
                  color: '#fff',
                  fontSize: 8,
                  fontWeight: 900,
                  letterSpacing: 1.5,
                  textTransform: 'uppercase',
                  padding: '2px 7px',
                  borderRadius: 10,
                }}
              >
                {captain.position}
              </div>

              {/* Shirt number badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 10,
                  left: 12,
                  background: captain.primaryColor,
                  color: captain.textOnPrimary,
                  border: '2px solid rgba(255,255,255,0.5)',
                  fontSize: 11,
                  fontWeight: 900,
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {captain.number}
              </div>
            </div>

            {/* Name banner */}
            <div
              style={{
                background: `linear-gradient(90deg, ${captain.primaryColor} 0%, ${captain.secondaryColor === '#FFFFFF' ? '#333' : captain.secondaryColor} 100%)`,
                padding: '9px 14px 8px',
                borderTop: '3px solid rgba(255,255,255,0.2)',
              }}
            >
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 900,
                  letterSpacing: 0.5,
                  color: captain.textOnPrimary,
                  textTransform: 'uppercase',
                  textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {captain.name}
              </div>
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: captain.textOnPrimary,
                  opacity: 0.75,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  marginTop: 2,
                }}
              >
                Spielführer · Trikot #{captain.number}
              </div>
            </div>

            {/* Footer */}
            <div
              style={{
                background: '#f0f0f0',
                padding: '6px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '1px solid #ddd',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 14 }}>{flag}</span>
                <span style={{ fontSize: 8, fontWeight: 900, letterSpacing: 1, color: '#555', textTransform: 'uppercase' }}>
                  {country}
                </span>
              </div>
              <span style={{ fontSize: 8, color: '#999', fontWeight: 700 }}>
                © PANINI 2026
              </span>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
