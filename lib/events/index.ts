import type { EventSkin } from './types';
import { BASE_EN } from './base-en';

// Every event stand page. To add one: copy base-en.ts, put its images in
// public/events/<slug>/, register it here. See lib/events/README.md.
const SKINS: EventSkin[] = [BASE_EN];

export const EVENTS: Record<string, EventSkin> = Object.fromEntries(SKINS.map(s => [s.slug, s]));

export function getEvent(slug: string): EventSkin | null {
  return Object.prototype.hasOwnProperty.call(EVENTS, slug) ? EVENTS[slug] : null;
}

export type { EventSkin } from './types';
