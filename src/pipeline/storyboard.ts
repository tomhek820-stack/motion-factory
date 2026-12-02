import { writeFileSync } from 'node:fs';
const shots = [1,2,3,4,5].map(i => ({ id: i, duration_s: 6, motion: ['camera-push','mask-wipe','text-stagger','parallax','zoom-blur'][i-1], transition_in: i === 1 ? null : 'slide' }));
writeFileSync('projects/current/storyboard.json', JSON.stringify({ shots }, null, 2));
console.log('storyboard.json written');
