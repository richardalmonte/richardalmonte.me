import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

/** Marker left in content and config for text only Richard can provide. */
const MARKER = 'TODO(Richard)';

/** Text files in the build output that a visitor or crawler can read. */
const CHECKED = /\.(html|txt|xml|json)$/;

/** Recursively lists every file under `dir`. */
async function listFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? listFiles(join(dir, e.name)) : Promise.resolve([join(dir, e.name)]))),
  );
  return nested.flat();
}

/** Fails the build when a `TODO(Richard)` placeholder reaches the published output. */
export default function noTodo(): AstroIntegration {
  return {
    name: 'no-todo',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await listFiles(root)).filter((f) => CHECKED.test(f));
        const offenders: string[] = [];
        for (const file of files) {
          if ((await readFile(file, 'utf8')).includes(MARKER)) offenders.push(file.slice(root.length));
        }
        if (offenders.length > 0) {
          throw new Error(`${MARKER} placeholder found in the build output:\n  ${offenders.join('\n  ')}`);
        }
        logger.info(`No ${MARKER} placeholders in ${files.length} files.`);
      },
    },
  };
}
