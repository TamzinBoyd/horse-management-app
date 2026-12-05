// The horses on the yard. Adding a horse is one line here.
export const HORSES = {
  gem: { label: 'Gem' },
  cookie: { label: 'Cookie' },
} as const;

export type HorseId = keyof typeof HORSES;
export const HORSE_IDS = Object.keys(HORSES) as HorseId[];

/** Non-horse subject for activities that concern the land rather than a horse. */
export const LAND = 'land' as const;
export type LandId = typeof LAND;

/** What an activity is about: a single horse, or the land. */
export type Subject = HorseId | LandId;

/** What the horse picker offers: one horse, both horses, or the land. */
export type HorseChoice = HorseId | 'both' | LandId;

export const CHOICE_LABELS: Record<HorseChoice, string> = {
  ...Object.fromEntries(HORSE_IDS.map((id) => [id, HORSES[id].label])),
  both: 'Both',
  land: 'Land',
} as Record<HorseChoice, string>;

export function horsesFromChoice(choice: HorseChoice): Subject[] {
  return choice === 'both' ? [...HORSE_IDS] : [choice];
}

export function choiceFromHorses(horses: Subject[]): HorseChoice {
  if (horses.length !== 1) return 'both';
  return horses[0];
}

export function horseLabel(horses: Subject[]): string {
  if (horses.length !== 1) return 'Both';
  return CHOICE_LABELS[horses[0]];
}
