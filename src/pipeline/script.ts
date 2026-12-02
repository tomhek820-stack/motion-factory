import { writeFileSync, readFileSync } from 'node:fs';
const brief = JSON.parse(readFileSync('projects/current/brief.json', 'utf8'));
writeFileSync('projects/current/script.md', '# Script\n\n> Idea: ' + brief.idea + '\n\n1. intro\n2. problem\n3. solution\n4. demo\n5. cta\n');
console.log('script.md written');
