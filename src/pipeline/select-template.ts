import { writeFileSync } from 'node:fs';
writeFileSync('projects/current/template.json', JSON.stringify({ template: 'tool-demo', reason: 'content_type=tool-demo', motions: ['camera-push','mask-wipe','text-stagger','parallax','zoom-blur'] }, null, 2));
console.log('template selected: tool-demo');
