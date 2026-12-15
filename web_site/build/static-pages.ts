import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { PROJECTS } from '../src/data/projects';

// Static hosts need a real HTML entry for each route; all entries share the same bundle.
export const staticPages = (): Plugin => {
  let outputDirectory: string;
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const html = await readFile(join(outputDirectory, 'index.html'), 'utf8');
      const routes = ['/home', ...Object.values(PROJECTS).map(project => project.path)];
      await Promise.all(routes.map(async route => {
        const directory = join(outputDirectory, route.slice(1));
        await mkdir(directory, { recursive: true });
        await writeFile(join(directory, 'index.html'), html);
      }));
      await writeFile(join(outputDirectory, '404.html'), html);
    },
  };
};
