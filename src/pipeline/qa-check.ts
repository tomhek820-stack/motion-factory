import { writeFileSync, statSync } from 'node:fs';
import { execSync } from 'node:child_process';
const file = process.argv.find((a: string) => a.endsWith('.mp4'));
if (!file) { console.error('no mp4 arg'); process.exit(1); }
const size = statSync(file).size;
const probe = JSON.parse(execSync('ffprobe -v quiet -print_format json -show_format -show_streams ' + file).toString());
const v = probe.streams.find((s: any) => s.codec_type === 'video');
const checks = { exists: size > 0, duration_ok: Number(probe.format.duration) > 1, video_codec_h264: v?.codec_name === 'h264', resolution_ok: v?.width >= 480, bitrate_ok: Number(probe.format.bit_rate) >= 4000000 };
const pass = Object.values(checks).every(Boolean);
writeFileSync('projects/current/qa_report.json', JSON.stringify({ file, checks, pass, ts: new Date().toISOString() }, null, 2));
console.log('QA', pass ? 'PASS' : 'FAIL', JSON.stringify(checks));
process.exit(pass ? 0 : 1);
