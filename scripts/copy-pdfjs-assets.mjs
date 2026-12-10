// Copies the pdf.js runtime assets (image decoders, CMaps, standard fonts) to public/pdfjs,
// so they always match the installed pdfjs-dist version. Runs before `dev` and `build`.
import { cpSync, rmSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const from = join(root, 'node_modules', 'pdfjs-dist');
const to = join(root, 'public', 'pdfjs');

rmSync(to, { recursive: true, force: true });
for (const dir of ['wasm', 'cmaps', 'standard_fonts']) {
  cpSync(join(from, dir), join(to, dir), {
    recursive: true,
    // quickjs only runs scripts embedded in PDF forms, which the editor doesn't support
    filter: (src) => !basename(src).startsWith('quickjs'),
  });
}
