// Writes scripts/.photos.json from site/src/data/photos.js so Python tools can read it.
import { writeFileSync } from 'node:fs';
import { numbered, batchRanges } from '../site/src/data/photos.js';
writeFileSync(new URL('./.photos.json', import.meta.url), JSON.stringify({ photos: numbered(), batches: batchRanges() }, null, 2));
console.log(`Wrote ${numbered().length} photos to scripts/.photos.json`);
