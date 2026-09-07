// Typed accessors over content.json so every consumer (apps, terminal, filesystem)
// agrees on the shape of a project / experience entry.
import content from './content.json';

export interface LinkMap {
    repo?: string;
    demo?: string;
    docs?: string;
    paper?: string;
    site?: string;
    appstore?: string;
    video?: string;
}

export interface ProjectEntry {
    id: string;
    title: string;
    description: string;
    tech: string[];
    links: LinkMap;
    /** Shown when a project has no public link (e.g. "Private repo"). */
    status?: string;
    highlight?: string;
}

export interface ExperienceEntry {
    id: string;
    role: string;
    company: string;
    duration: string;
    description: string;
    bullets: string[];
    tech: string[];
    links: LinkMap;
}

export const projects: ProjectEntry[] = content.projects;
export const experience: ExperienceEntry[] = content.experience;
export const profile = content.profile;
export const education = content.education;
export const skills = content.skills;

/** Human labels for the keys used in a LinkMap. */
export const LINK_LABELS: Record<keyof LinkMap, string> = {
    repo: 'Code',
    demo: 'Live',
    docs: 'Docs',
    paper: 'Paper',
    site: 'Website',
    appstore: 'App Store',
    video: 'YouTube review',
};

export const linkEntries = (links: LinkMap): Array<[keyof LinkMap, string]> =>
    (Object.entries(links) as Array<[keyof LinkMap, string | undefined]>).filter(
        (entry): entry is [keyof LinkMap, string] => Boolean(entry[1])
    );
