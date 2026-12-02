import { writeFileSync } from 'node:fs';
writeFileSync('projects/current/engine.json', JSON.stringify({ engine: 'revideo', reason: 'default for Reels/Shorts, MIT license', alternatives_rejected: ['remotion:license', 'motion-canvas:vector-only'] }, null, 2));
console.log('engine selected: revideo');
