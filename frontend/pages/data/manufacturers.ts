export type Manufacturer = 'Nike' | 'Adidas' | 'Puma' | 'Hummel' | 'Macron' | 'Marathon' | 'Uhlsport' | 'Sonstiges';

export const TEAM_MANUFACTURER: Record<string, Manufacturer> = {
  // Nike
  Frankreich:        'Nike',
  Brasilien:         'Nike',
  England:           'Nike',
  Portugal:          'Nike',
  USA:               'Nike',
  Niederlande:       'Nike',
  Kroatien:          'Nike',
  Kanada:            'Nike',
  Australien:        'Nike',
  Südkorea:          'Nike',
  Norwegen:          'Nike',
  Schottland:        'Nike',
  Türkei:            'Nike',
  Katar:             'Nike',
  Südafrika:         'Nike',

  // Adidas
  Deutschland:       'Adidas',
  Argentinien:       'Adidas',
  Spanien:           'Adidas',
  Mexiko:            'Adidas',
  Japan:             'Adidas',
  Belgien:           'Adidas',
  'Saudi-Arabien':   'Adidas',
  Ägypten:           'Adidas',
  Iran:              'Adidas',
  Algerien:          'Adidas',
  Neuseeland:        'Adidas',
  'DR Kongo':        'Adidas',
  Usbekistan:        'Adidas',
  Schweden:          'Adidas',
  Irak:              'Adidas',

  // Puma
  Uruguay:           'Puma',
  Senegal:           'Puma',
  Ghana:             'Puma',
  Tschechien:        'Puma',
  Österreich:        'Puma',
  Elfenbeinküste:    'Puma',
  Marokko:           'Puma',
  Schweiz:           'Puma',
  Paraguay:          'Puma',
  Jordanien:         'Puma',

  // Hummel
  Panama:            'Hummel',
  'Bosnien-Herzegowina': 'Hummel',

  // Macron
  Curaçao:           'Macron',
  'Kap Verde':       'Macron',
  Haiti:             'Macron',

  // Marathon (Ecuadorian brand)
  Ecuador:           'Marathon',

  // Uhlsport
  Tunesien:          'Uhlsport',
};

export const MANUFACTURER_COLORS: Record<Manufacturer, string> = {
  Nike:      'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
  Adidas:    'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  Puma:      'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
  Hummel:    'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
  Macron:    'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  Marathon:  'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300',
  Uhlsport:  'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  Sonstiges: 'bg-muted text-muted-foreground',
};

export function getManufacturer(team: string): Manufacturer {
  return TEAM_MANUFACTURER[team.trim()] ?? 'Sonstiges';
}

export function isNike(team: string): boolean {
  return getManufacturer(team) === 'Nike';
}

const MANUFACTURER_EMOJI: Partial<Record<Manufacturer, string>> = {
  Nike:     '💩',
  Adidas:   '🫶🏼',
  Puma:     '🐈',
  Uhlsport: '𝕌',
  Hummel:   '🐝',
  Macron:   '🅅',
  Marathon: '🏃🏽‍♂️',
};

/** Returns the emoji string for a team's manufacturer, empty string if none. */
export function nikeEmoji(team: string): string {
  const m = getManufacturer(team);
  const emoji = MANUFACTURER_EMOJI[m];
  return emoji ? ` ${emoji}` : '';
}

export const ALL_MANUFACTURERS: Manufacturer[] = ['Nike', 'Adidas', 'Puma', 'Hummel', 'Macron', 'Marathon', 'Uhlsport'];
