import { writeFileSync, mkdirSync } from 'node:fs';
const idea = process.env.IDEA ?? 'demo idea';
const platform = process.env.PLATFORM ?? 'TikTok';
const aspect = process.env.ASPECT ?? '9:16';
const duration = Number(process.env.DURATION ?? 60);
mkdirSync('projects/current', { recursive: true });
writeFileSync('projects/current/brief.json', JSON.stringify({ idea, platform, aspect, duration, audience: 'tech-savvy arabic speakers', tone: 'professional', content_type: 'tool-demo', generated_at: new Date().toISOString() }, null, 2));
console.log('brief.json written');
