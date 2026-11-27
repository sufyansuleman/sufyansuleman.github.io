import { load } from 'js-yaml';
import profileRaw from '../data/profile.yml?raw';
import cvRaw from '../data/cv.yml?raw';
import projectsRaw from '../data/projects.yml?raw';
import capabilitiesRaw from '../data/capabilities.yml?raw';

// Vite inlines `?raw` imports at build time, so this survives bundling
// (a runtime fs.readFileSync path does not, since dist/ moves relative to src/).
export function loadYaml<T>(raw: string): T {
  return load(raw) as T;
}

export interface ResearchTheme {
  name: string;
  blurb: string;
}

export interface Language {
  language: string;
  level: string;
}

export interface Profile {
  collaborations?: { title: string; blurb: string; publications: string[] }[];
  name: string;
  title: string;
  affiliation: string;
  affiliation_secondary?: string;
  location: string;
  tagline: string;
  kicker: string;
  descriptor: string;
  statement_short: string[];
  hero_lead: string;
  hero_paragraphs: string[];
  statement_eyebrow: string;
  statement_aside: string;
  values_title: string;
  values: string[];
  statement_paragraphs: string[];
  subheadline: string;
  roles: string[];
  interests: string[];
  socials: {
    github: string;
    orcid: string;
    linkedin: string;
    scholar: string;
    email: string;
  };
  bio_short: string;
  bio_long: string;
  emails_institutional?: { label: string; address: string }[];
  analytics?: { goatcounter?: string; since?: string };
  research_themes: ResearchTheme[];
  languages: Language[];
}

export const profile = loadYaml<Profile>(profileRaw);

export interface CvPosition {
  title: string;
  org: string;
  dept?: string;
  location: string;
  start: string;
  end: string;
  summary?: string;
  highlights?: string[];
}

export interface CvEducation {
  degree: string;
  field: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  thesis?: string;
  funding?: string;
}

export interface CvTeaching {
  title: string;
  role: string;
  org: string;
  period: string;
  url?: string;
  doi?: string;
  note?: string;
}

export interface CvSupervision {
  count: number;
  level: string;
  org: string;
  period: string;
}

export interface CvSoftware {
  name: string;
  role: string;
  platform?: string;
  url?: string;
  doi?: string;
  note?: string;
}

export interface CvConsortium {
  name: string;
  role: string;
  period: string;
  outcome?: string;
}

export interface CvTalk {
  title: string;
  venue: string;
  year: number;
  type: string;
}

export interface CvManuscript {
  title: string;
  role: string;
  year: number;
}

export interface CvAward {
  title: string;
  org: string;
  period: string;
}

export interface CvMembership {
  name: string;
  since: string;
}

export interface CvCertification {
  name: string;
  issuer: string;
  year?: number;
}

export interface CvTraining {
  name: string;
  org: string;
  year: number;
}

export interface Cv {
  positions: CvPosition[];
  education: CvEducation[];
  teaching: CvTeaching[];
  supervision: CvSupervision[];
  software: CvSoftware[];
  consortia: CvConsortium[];
  talks: CvTalk[];
  manuscripts_in_preparation: CvManuscript[];
  awards: CvAward[];
  memberships: CvMembership[];
  certifications: CvCertification[];
  training: CvTraining[];
  skills: Record<string, string[]>;
  languages: Language[];
}

export const cv = loadYaml<Cv>(cvRaw);

export interface ProjectPeriod {
  start: string;
  end?: string;
}

export interface ProjectMilestone {
  date: string;
  label: string;
}

export interface ProjectRelated {
  publications: string[];
  tools: string[];
  courses: string[];
  datasets: string[];
  // Side projects and consortium work linked to the project but not a direct output of it.
  contributions?: { id: string; note: string }[];
}

export interface Project {
  slug: string;
  title: string;
  status: 'active' | 'in-preparation' | 'completed';
  period: ProjectPeriod;
  summary: string;
  role: string;
  methods: string[];
  outcomes: string[];
  related: ProjectRelated;
  milestones?: ProjectMilestone[];
}

export const projects = loadYaml<{ projects: Project[] }>(projectsRaw).projects;

// Reverse lookup: research projects that list a catalog item (by slug, any case)
// under related tools, courses or datasets.
export function projectsForItem(slug: string): Project[] {
  const key = slug.toLowerCase();
  const has = (list: string[] | undefined) => (list ?? []).some((s) => s.toLowerCase() === key);
  return projects.filter((p) => has(p.related.tools) || has(p.related.courses) || has(p.related.datasets));
}

export interface Capability {
  title: string;
  body: string[];
  chips: string[];
}

export interface CapabilitiesPage {
  lede: string;
  capabilities: Capability[];
  principles_title: string;
  principles: string[];
  evidence_title: string;
  evidence: { label: string; href: string }[];
}

export const capabilities = loadYaml<CapabilitiesPage>(capabilitiesRaw);

export { nav } from './nav';
