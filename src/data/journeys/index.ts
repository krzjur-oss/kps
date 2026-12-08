import type { Journey } from './types';
import { introJourney } from './intro';

export * from './types';
export { introJourney } from './intro';

export const journeyLoaders: Record<string, () => Promise<{ default: Journey }>> = {
  "intro": () => Promise.resolve({ default: introJourney }),
  "gospel": () => import('./gospel'),
  "paul1": () => import('./paul1'),
  "paul2": () => import('./paul2'),
  "paul3": () => import('./paul3'),
  "abraham": () => import('./abraham'),
  "joseph": () => import('./joseph'),
  "exodus": () => import('./exodus'),
  "joshua": () => import('./joshua'),
  "noah_journey": () => import('./noah_journey'),
  "nations": () => import('./nations'),
  "nt_events": () => import('./nt_events'),
  "nt_miracles": () => import('./nt_miracles'),
  "holy_family": () => import('./holy_family'),
  "israel_conquests": () => import('./israel_conquests'),
  "apostles_journeys": () => import('./apostles_journeys'),
  "peter_journey": () => import('./peter_journey'),
  "ruth_journey": () => import('./ruth_journey'),
  "samuel_journey": () => import('./samuel_journey'),
  "elijah_journey": () => import('./elijah_journey'),
  "isaiah_journey": () => import('./isaiah_journey'),
  "daniel": () => import('./daniel'),
  "kings": () => import('./kings'),
};

const journeyCache = new Map<string, Journey>([
  ['intro', introJourney],
]);

export async function loadJourney(id: string): Promise<Journey> {
  if (journeyCache.has(id)) {
    return journeyCache.get(id)!;
  }
  const loader = journeyLoaders[id];
  if (!loader) {
    console.warn(`[loadJourney] Nieznane ID trasy: "${id}"`);
    throw new Error(`Nieznane ID trasy: "${id}"`);
  }
  const mod = await loader();
  const journey = mod.default;
  journeyCache.set(id, journey);
  return journey;
}
