//fileSystem.ts
import content from '../data/content.json';
import { experience, projects, linkEntries, LINK_LABELS, type LinkMap } from '../data/portfolio';

// Types for Filesystem
export interface FSNode {
    type: 'file' | 'dir';
    content?: string;
    children?: { [key: string]: FSNode };
}

const slugify = (value: string): string =>
    value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

const renderLinks = (links: LinkMap): string[] => {
    const entries = linkEntries(links);
    if (entries.length === 0) return [];
    return ['', 'Links:', ...entries.map(([key, url]) => `  ${LINK_LABELS[key]}: ${url}`)];
};

// experience/ — one text file per role, generated from content.json
const buildExperienceDir = (): { [key: string]: FSNode } => {
    const children: { [key: string]: FSNode } = {};
    experience.forEach((exp) => {
        const lines = [
            `${exp.role} — ${exp.company}`,
            exp.duration,
            '',
            exp.description,
            '',
            ...exp.bullets.map((b) => `  • ${b}`),
            '',
            `Tech: ${exp.tech.join(', ')}`,
            ...renderLinks(exp.links),
        ];
        children[`${exp.id}.txt`] = { type: 'file', content: lines.join('\n') };
    });
    return children;
};

// projects/ — one text file per project, generated from content.json
const buildProjectsDir = (): { [key: string]: FSNode } => {
    const children: { [key: string]: FSNode } = {};
    projects.forEach((project) => {
        const lines = [
            project.title,
            project.highlight ?? '',
            '',
            project.description,
            '',
            `Tech: ${project.tech.join(', ')}`,
            ...(project.status ? ['', `Status: ${project.status}`] : []),
            ...renderLinks(project.links),
        ].filter((line, i, all) => !(line === '' && all[i - 1] === ''));
        children[`${slugify(project.id)}.md`] = { type: 'file', content: lines.join('\n') };
    });
    return children;
};

// Initial state from content.json
// content.json structure: { filesystem: { home: { karan: ... } } }
const initialFS: { [key: string]: FSNode } = JSON.parse(JSON.stringify(content.filesystem));

// Populate the generated directories so the Explorer and Terminal stay in sync
// with the Projects / Experience apps.
const homeDir = initialFS.home?.children?.karan;
if (homeDir?.children) {
    homeDir.children.experience = { type: 'dir', children: buildExperienceDir() };
    homeDir.children.projects = { type: 'dir', children: buildProjectsDir() };
}

// Helper to resolve path
export const resolvePath = (path: string, currentDir: string): string => {
    if (path.startsWith('/')) {
        // Absolute path
        // Remove trailing slash if present unless it's root
        return path === '/' ? '/' : path.replace(/\/$/, '');
    }

    // Relative path
    const parts = path.split('/');
    const stack = currentDir === '/' ? [] : currentDir.split('/').filter(Boolean);

    for (const part of parts) {
        if (part === '.') continue;
        if (part === '..') {
            stack.pop();
        } else {
            // Handles standard file or directory names.
            stack.push(part);
        }
    }

    const resolved = '/' + stack.join('/');
    return resolved || '/';
};

// Get node at path
export const getNode = (path: string): FSNode | null => {
    if (path === '/') return { type: 'dir', children: initialFS }; // Root maps to top level

    const parts = path.split('/').filter(Boolean);
    let current: FSNode = { type: 'dir', children: initialFS };

    for (const part of parts) {
        // Check if current has children and the part exists
        const next = current.children?.[part];
        if (!next) {
            return null;
        }
        current = next;
    }

    return current;
};

// Read file content
export const readFile = (path: string): string | null => {
    const node = getNode(path);
    if (node && node.type === 'file') return node.content || '';
    return null;
};

// List directory
export const listDir = (path: string): string[] | null => {
    const node = getNode(path);
    if (node && node.type === 'dir' && node.children) return Object.keys(node.children);
    return null;
};
