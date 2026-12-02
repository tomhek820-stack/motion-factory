import { writeFileSync, readFileSync } from 'node:fs';
const sb: any = JSON.parse(readFileSync('projects/current/storyboard.json', 'utf8'));
let t = 0;
const timeline = sb.shots.map((s: any) => {
  const start = t; t += s.duration_s;
  return { shot_id: s.shot_id, start_s: start, end_s: t, motion: s.motion, text: s.text };
});
writeFileSync('projects/current/timeline.json', JSON.stringify({ total_s: t, timeline }, null, 2));
console.log('✓ timeline.json written, total ' + t + 's');
