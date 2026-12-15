import { groups, Group } from './catalog';
import { Landing } from './landing-types';
import { build } from './landings/build';
import { grow } from './landings/grow';
import { operate } from './landings/operate';
import { automate } from './landings/automate';
import { withCopy } from './landings/copy';

export type { Landing, Variant } from './landing-types';

/** Built-in content for every service page; it also seeds the database on first setup. */
export const landings: Landing[] = [...build, ...grow, ...operate, ...automate].map(withCopy);

export const landingBySlug = (slug: string, list: Landing[] = landings) => list.find(l => l.slug === slug);

/** Services grouped as in the main menu: Build, Grow, Operate, Automate. */
export const serviceMenu = (list: Landing[] = landings) =>
  groups.map(g => ({ ...g, items: list.filter(l => l.group === (g.id as Group)) }));
