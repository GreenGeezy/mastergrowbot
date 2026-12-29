import { build } from 'esbuild';
import path from 'node:path';
import { normalizePath, type Plugin } from 'vite';

const ID = 'virtual:grow-guides';

/** The GrowGuide fields read here. The full type lives in src/data/growGuides.ts. */
type Guide = Record<'slug' | 'title' | 'h1' | 'shortDescription' | 'metaTitle' | 'metaDescription' | 'modifiedDate' | 'intro', string> & {
  sections: { heading: string; body?: string; bodyHtml?: string }[];
  faqs: { question: string; answer: string }[];
};

/**
 * Splits src/data/growGuides.ts at build time so a page downloads only the guide it shows.
 * Guides are still written in src/data/growGuides.ts; nothing here needs editing for a new one.
 *
 *   virtual:grow-guides               titles and summaries of every guide, plus one loader per guide
 *   virtual:grow-guides/guide/<slug>  the full text of one guide
 *   virtual:grow-guides/search        lower-case text of every guide, for the hub search box
 *
 * Browser code must import src/lib/guideLoader.ts, never the growGuides array itself:
 * importing the array puts the text of every guide back into the page.
 */
export function growGuidesPlugin(): Plugin {
  let root = process.cwd();
  let source: ReturnType<typeof readGuides> | undefined;

  return {
    name: 'grow-guides',
    configResolved(config) {
      root = config.root;
    },
    buildStart() {
      source = undefined;
    },
    resolveId(id) {
      if (id === ID || id.startsWith(`${ID}/`)) return `\0${id}`;
    },
    async load(id) {
      if (!id.startsWith(`\0${ID}`)) return;
      const { guides, files } = await (source ??= readGuides(root));
      files.forEach((file) => this.addWatchFile(file));

      const name = id.slice(ID.length + 2);
      if (name === '') {
        const summaries = guides.map(({ slug, title, shortDescription, modifiedDate }) => ({ slug, title, shortDescription, modifiedDate }));
        const loaders = guides.map(({ slug }) => `${JSON.stringify(slug)}: () => import(${JSON.stringify(`${ID}/guide/${slug}`)})`);
        return `export const guideSummaries = ${JSON.stringify(summaries)};\nexport const guideLoaders = {${loaders.join(',\n')}};`;
      }
      if (name === 'search') {
        return `export default ${JSON.stringify(Object.fromEntries(guides.map((guide) => [guide.slug, searchText(guide)])))};`;
      }
      const guide = guides.find(({ slug }) => name === `guide/${slug}`);
      if (!guide) this.error(`Unknown grow guide module: ${name}`);
      return `export default ${JSON.stringify(guide)};`;
    },
    // Dev server: show guide edits straight away.
    async handleHotUpdate({ file, server }) {
      if (!source || !(await source.catch(() => undefined))?.files.includes(file)) return;
      source = undefined;
      for (const module of server.moduleGraph.idToModuleMap.values()) {
        if (module.id?.startsWith(`\0${ID}`)) server.moduleGraph.invalidateModule(module);
      }
      server.ws.send({ type: 'full-reload' });
      return [];
    },
  };
}

async function readGuides(root: string): Promise<{ guides: Guide[]; files: string[] }> {
  const result = await build({
    entryPoints: [path.resolve(root, 'src/data/growGuides.ts')],
    absWorkingDir: root,
    bundle: true,
    platform: 'node',
    format: 'esm',
    alias: { '@': path.resolve(root, 'src') },
    metafile: true,
    write: false,
    logLevel: 'silent',
  });
  const code = Buffer.from(result.outputFiles[0].contents).toString('base64');
  const { growGuides } = (await import(`data:text/javascript;base64,${code}`)) as { growGuides: Guide[] };
  return {
    guides: growGuides,
    files: Object.keys(result.metafile.inputs).map((file) => normalizePath(path.resolve(root, file))),
  };
}

function searchText(guide: Guide): string {
  return [
    guide.title,
    guide.h1,
    guide.shortDescription,
    guide.metaTitle,
    guide.metaDescription,
    guide.intro,
    guide.slug.replace(/-/g, ' '),
    ...guide.sections.flatMap((section) => [section.heading, section.body ?? '', section.bodyHtml ?? '']),
    ...guide.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ]
    .join(' ')
    .toLowerCase();
}
