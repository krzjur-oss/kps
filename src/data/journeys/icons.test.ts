import { describe, it, expect } from 'vitest';
import { journeyLoaders } from './index';
import { iconMap } from '../../lib/iconMap';

describe('Spójność ikon stacji we wszystkich trasach (C-3)', () => {
  it('każdy iconName używany w 23 trasach istnieje w jawnej mapie iconMap', async () => {
    const ids = Object.keys(journeyLoaders);
    expect(ids.length).toBe(23);

    for (const id of ids) {
      const mod = await journeyLoaders[id]();
      for (const event of mod.default.events) {
        expect(
          iconMap[event.iconName],
          `Brak ikony "${event.iconName}" w iconMap (trasa "${id}", stacja ${event.id})`
        ).toBeDefined();
      }
    }
  });
});
