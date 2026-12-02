import { writeFileSync, readFileSync, existsSync } from 'node:fs';
const MOTIONS = ['camera-push','mask-wipe','text-stagger','parallax','zoom-blur'];
let shots: any[];
if (existsSync('projects/current/script.json')) {
  const s: any = JSON.parse(readFileSync('projects/current/script.json', 'utf8'));
  shots = s.scenes.map((sc: any, i: number) => ({
    shot_id: sc.id,
    duration_s: sc.duration_s,
    text: sc.text,
    visual: sc.visual,
    motion: MOTIONS[i % MOTIONS.length],
    transition_in: i === 0 ? null : 'slide',
  }));
} else {
  shots = [1,2,3,4,5].map(i => ({ shot_id: i, duration_s: 6, motion: MOTIONS[i-1], transition_in: i === 1 ? null : 'slide' }));
}
writeFileSync('projects/current/storyboard.json', JSON.stringify({ shots }, null, 2));
console.log('✓ storyboard.json written with ' + shots.length + ' shots');
