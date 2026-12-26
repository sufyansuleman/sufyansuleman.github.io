export interface NavItem {
  label: string;
  href: string;
}

export const nav: NavItem[] = [
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Tools', href: '/tools/' },
  { label: 'Courses', href: '/courses/' },
  { label: 'Books', href: '/books/' },
  { label: 'CV', href: '/cv/' }
];
