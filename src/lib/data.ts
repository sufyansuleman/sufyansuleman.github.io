import { load } from 'js-yaml';
import profileRaw from '../data/profile.yml?raw';
import cvRaw from '../data/cv.yml?raw';
import projectsRaw from '../data/projects.yml?raw';

// Vite inlines `?raw` imports at build time, so this survives bundling
// (a runtime fs.readFileSync path does not, since dist/ moves relative to src/).
export function loadYaml<T>(raw: string): T {
  return load(raw) as T;
}

export interface ResearchArea {
  slug: string;
  name: string;
  blurb: string;
  projects: string[];
  tools?: string[];
  link?: string;
}

export interface Language {
  language: string;
  level: string;
}

export interface Profile {
  collaborations?: { title: string; contribution?: string; blurb: string; publications: string[] }[];
  name: string;
  title: string;
  affiliation: string;
  affiliation_secondary?: string;
  location: string;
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
  email_personal?: string;
  analytics?: { goatcounter?: string; since?: string };
  research_areas: ResearchArea[];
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
  supervisors?: string;
  defended?: string;
  note?: string;
  funding?: string;
}

export interface CvTeaching {
  // Open online course: on the CV, but not under university teaching on the Teaching page.
  open?: boolean;
  title: string;
  role: string;
  org: string;
  period: string;
  url?: string;
  doi?: string;
  note?: string;
}

export interface CvSupervision {
  text: string;
  org: string;
}

export interface CvBook {
  title: string;
  year: number;
  details?: string;
  url?: string;
  doi?: string;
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

export interface CvGrant {
  title: string;
  funder: string;
  amount?: string;
  period: string;
  note?: string;
}

export interface CvService {
  title: string;
  org: string;
  period: string;
  note?: string;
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
  books: CvBook[];
  software: CvSoftware[];
  consortia: CvConsortium[];
  talks: CvTalk[];
  manuscripts_in_preparation: CvManuscript[];
  grants: CvGrant[];
  service: CvService[];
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

export { nav } from './nav';
