import type { CatalogItem } from './catalog';
import { isConference, type Publication } from './publications';
import { profile } from './data';

export type OutputType = 'Journal article' | 'Conference abstract' | 'Software' | 'Course' | 'Dataset' | 'Archive';

export interface Output {
  id: string;
  type: OutputType;
  title: string;
  description: string;
  year: number | null;
  href: string;
  external: boolean;
}

// Essays and books are not research outputs; they live on the Writing page only.

function publicationHref(pub: Publication): { href: string; external: boolean } {
  if (pub.doi) return { href: `https://doi.org/${pub.doi}`, external: true };
  if (pub.oa_url) return { href: pub.oa_url, external: true };
  return { href: profile.socials.orcid, external: true };
}

export function pubToOutput(pub: Publication): Output {
  const { href, external } = publicationHref(pub);
  return {
    id: `pub:${pub.id}`,
    type: isConference(pub) ? 'Conference abstract' : 'Journal article',
    title: pub.title,
    description: pub.journal ?? '',
    year: pub.year,
    href,
    external
  };
}

// Internal detail page where one exists, otherwise the external site.
export function itemHref(item: CatalogItem, type: OutputType): { href: string; external: boolean } {
  if (type === 'Course') return { href: `/courses/${item.urlSlug}/`, external: false };
  if (item.categories.includes('tool')) return { href: `/tools/${item.urlSlug}/`, external: false };
  const ext = item.links.site ?? item.links.launch ?? item.links.github ?? item.links.docs;
  return { href: ext ?? '/publications/', external: Boolean(ext) };
}
