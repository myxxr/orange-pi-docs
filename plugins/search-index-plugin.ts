import fs from 'node:fs';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';

interface SearchEntry {
  t: string;
  u: string;
  c: string;
}

function parseFrontmatter(text: string): {fm: Record<string, string>; body: string} {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return {fm: {}, body: text};
  const fm: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    if (!line || line.startsWith(' ') || line.startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx > 0) {
      fm[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
    }
  }
  return {fm, body: m[2]};
}

function walkDir(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkDir(full));
    } else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) {
      out.push(full);
    }
  }
  return out.sort();
}

function bodyToPlain(body: string): string {
  return body
    .split(/\r?\n/)
    .filter((ln) => {
      if (/^\s*(import|export)\s+/.test(ln)) return false;
      if (/^\s*\|[\s:-]+\|/.test(ln)) return false; // table separator row
      if (/^\s*:::/.test(ln)) return false; // admonition markers
      return true;
    })
    .join('\n')
    // image md -> keep alt text
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, ' $1 ')
    // link md -> keep text and url slug (useful for searching model slugs)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, ' $1 $2 ')
    // strip jsx/html tags
    .replace(/<[^>]+>/g, ' ')
    // code fence markers (keep code lines inside!)
    .replace(/^\s*```[^\n]*$/gm, ' ')
    // markdown syntax chars
    .replace(/[`*_>#|~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 12000);
}

function buildIndex(docsDir: string): string {
  const files = walkDir(docsDir);
  const items: SearchEntry[] = [];
  for (const fp of files) {
    const rel = path.relative(docsDir, fp).replace(/\\/g, '/');
    const d = path.posix.dirname(rel);
    const dirPart = d === '.' ? '' : d + '/';
    const stem = path.posix.basename(rel).replace(/\.(mdx?|md)$/, '');
    const {fm, body} = parseFrontmatter(fs.readFileSync(fp, 'utf-8'));
    const slug = fm.slug !== undefined ? fm.slug : stem;

    let url: string;
    if (slug === '/') {
      url = '/docs/';
    } else if (slug.startsWith('/')) {
      url = '/docs' + slug;
    } else if (stem === 'index' && fm.slug === undefined) {
      url = '/docs/' + d;
    } else {
      url = '/docs/' + dirPart + slug;
    }
    if (url.length > 5 && url.endsWith('/')) url = url.slice(0, -1);

    const title = (fm.title || stem).replace(/^['"]|['"]$/g, '');
    items.push({t: title, u: url, c: bodyToPlain(body)});
  }
  return JSON.stringify({v: 1, count: items.length, items});
}

export default function searchIndexPlugin(context: LoadContext): Plugin {
  const docsDir = path.join(context.siteDir, 'docs');
  const staticFile = path.join(context.siteDir, 'static', 'search-index.json');

  const writeIfChanged = (filePath: string, content: string) => {
    if (fs.existsSync(filePath) && fs.readFileSync(filePath, 'utf-8') === content) return;
    fs.mkdirSync(path.dirname(filePath), {recursive: true});
    fs.writeFileSync(filePath, content, 'utf-8');
  };

  return {
    name: 'custom-search-index',
    loadContent() {
      // Generate index during dev & build start; write into static/ only when changed to avoid watcher loops
      writeIfChanged(staticFile, buildIndex(docsDir));
      return Promise.resolve({});
    },
    postBuild({outDir}) {
      // Ensure the latest index exists in the production output directory as well
      const content = buildIndex(docsDir);
      writeIfChanged(path.join(outDir, 'search-index.json'), content);
      writeIfChanged(staticFile, content);
    },
  };
}
