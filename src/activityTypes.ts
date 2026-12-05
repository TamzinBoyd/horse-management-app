// Single source of truth for activity types. Forms, calendar colours and the
// summary view are all generated from this file. Field titles are placeholders.

import { horseLabel, type Subject } from './horses';

export type FieldDef = {
  key: string;
  label: string;
  /** 'image' stores the photo as a compressed data URL string. */
  input: 'text' | 'number' | 'textarea' | 'select' | 'image';
  options?: string[];
};

export type ActivityTypeDef = {
  label: string;
  /** Pastel colour used for calendar events and the legend. */
  color: string;
  fields: FieldDef[];
};

export type ActivityType =
  | 'ride'
  | 'feed'
  | 'vet'
  | 'farrier'
  | 'dentist'
  | 'worming'
  | 'physio'
  | 'observation'
  | 'other'
  | 'weight'
  | 'delivery'
  | 'land';

export const ACTIVITY_TYPES: Record<ActivityType, ActivityTypeDef> = {
  ride: {
    label: 'Exercise',
    color: '#bfe0f5',
    fields: [
      { key: 'type', label: 'Select an activity', input: 'select', options: ['Ride', 'Inhand inc poles', 'Lunge', 'Groundwork'] },
      { key: 'durtion', label: 'Duration in mins', input: 'number' },
      { key: 'location', label: 'Location',  input: 'select', options: ['School', 'Field', 'Hack', 'Lane', 'Other']},
       { key: 'focus', label: 'Session focus', input: 'textarea' },
       { key: 'What went well', label: 'What went well', input: 'text' },
       { key: 'What did not go went well', label: 'Negatives', input: 'text' },
       { key: 'notes', label: 'Notes', input: 'textarea' },
    ],
  },
  feed: {
    label: 'Feed',
    color: '#6e816dff',
    fields: [
      { key: 'change', label: 'Change type', input: 'select', options: ['Feed', 'Grazing', 'Hay', 'Routine'] },
      { key: 'notes', label: 'Notes', input: 'textarea' },
    ],
  },
  vet: {
    label: 'Vet',
    color: '#8d6576ff',
    fields: [
      { key: 'reason', label: 'Reason', input: 'select', options: ['Vaccinations', 'Other'] },
      { key: 'locations', label: 'Location', input: 'select', options: ['Home', 'Vets'] },
      { key: 'vetName', label: 'Vets name', input: 'text' },
      { key: 'issue', label: 'Issue', input: 'textarea' },
      { key: 'resolution', label: 'Resolution / treatment', input: 'textarea' },
    ],
  },
  farrier: {
    label: 'Farrier',
    color: '#fbeeb0',
    fields: [
      { key: 'weeks', label: 'Number of weeks', input: 'number' },
      { key: 'notes', label: 'Notes', input: 'textarea' },
    ],
  },
  dentist: {
    label: 'Dentist',
    color: '#dfb6ddff',
    fields: [
      { key: 'notes', label: 'Notes', input: 'textarea' },
      { key: 'followup', label: 'Follow up', input: 'text' },

    ],
  },
  worming: {
    label: 'Worming',
    color: '#ffd6b0',
    fields: [
      { key: 'type', label: 'Type', input: 'select', options: ['Wormer', 'FEC', 'Taperworm'] },
      { key: 'product', label: 'Product', input: 'text' },
      { key: 'results', label: 'Results', input: 'text' },
    ],
  },
  physio: {
    label: 'Physio',
    color: '#e8d3b9',
    fields: [
      { key: 'name', label: 'Name', input: 'text' },
      { key: 'reason', label: 'Reason', input: 'textarea' },
      { key: 'notes', label: 'Notes', input: 'textarea' },

    ],
  },
  observation: {
    label: 'Observation',
    color: '#ac8997ff',
    fields: [
      { key: 'notes', label: 'Notes', input: 'textarea' },
    ],
  },
  other: {
    label: 'Other',
    color: '#ffb8b8',
    fields: [
      { key: 'type', label: 'Type', input: 'select', options: ['Saddler', 'Clipped', 'Lice treatment', 'Misc'] },
      { key: 'notes', label: 'Notes', input: 'textarea' },
    ],
  },
  weight: {
    label: 'Weight',
    color: '#d4f0f0',
    fields: [
      { key: 'weight', label: 'Weight in KG', input: 'number' },
      { key: 'photo', label: 'Photo', input: 'image' },
      { key: 'notes', label: 'Notes', input: 'textarea' },
    ],
  },
    delivery: {
    label: 'Delivery',
    color: '#bedac2ff',
    fields: [
      { key: 'type', label: 'Type', input: 'select', options: ['Hay', 'Bedding', 'Feed', 'Other'] },
      { key: 'notes', label: 'Notes', input: 'textarea' },
    ],
  },
  land: {
    label: 'Land',
    color: '#cfe8c4',
    fields: [
      {
        key: 'task',
        label: 'Task',
        input: 'select',
        options: [
          'Muck',
          'Re-seed',
          'Mow',
          'Hay delivery',
          'Spray',
          'Aerate',
          'Moved fields',
          'Fertilise',
          'Mulch',
          'Season review',
          'Other',
        ],
      },
      { key: 'location', label: 'Location', input: 'text' },
      { key: 'notes', label: 'Notes', input: 'textarea' },
      { key: 'file', label: 'File upload', input: 'image' },
    ],
  },
};

export const ACTIVITY_TYPE_KEYS = Object.keys(ACTIVITY_TYPES) as ActivityType[];

/** Types offered in the activity type picker. Land is chosen via the Land option instead. */
export const PICKABLE_ACTIVITY_TYPE_KEYS = ACTIVITY_TYPE_KEYS.filter((k) => k !== 'land');

/**
 * Label for an activity in the calendar and headings, e.g. "Farrier · Gem".
 * Land shows its chosen task instead of a horse, e.g. "Land · Mow".
 */
export function activityTitle(type: ActivityType, horses: Subject[], data: Record<string, string | number> = {}): string {
  if (type === 'land') {
    const task = data.task;
    return task ? `${ACTIVITY_TYPES.land.label} · ${task}` : ACTIVITY_TYPES.land.label;
  }
  return `${ACTIVITY_TYPES[type].label} · ${horseLabel(horses)}`;
}

/** Types that usually apply to both horses, so the horse picker defaults to Both. */
export const SHARED_ACTIVITY_TYPES: ActivityType[] = [
  'feed',
  'vet',
  'farrier',
  'dentist',
  'worming',
  'physio',
  'other',
  'delivery',
];
