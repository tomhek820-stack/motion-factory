import { writeFileSync, statSync } from 'node:fs';
import { execSync } from 'node:child_process';
const file = process.argv.find((a: string) => a.endsWith('.mp4'));
if (!file) { console.error('no mp4 arg'); process.exit(1); }
const size = statSync(file).size;
const probe = JSON.parse(execSync('ffprobe -v quiet -print_format json -show_format -show_streams ' + file).toString());
const v = probe.streams.find((s: any) => s.codec_type === 'video');
const duration = Number(probe.format?.duration ?? 0);
const computedBitrate = duration > 0 ? Math.round((size * 8) / duration) : 0;
const checks = {
  exists: size > 0,
  min_size_1kb: size >= 1000,
  duration_ok: duration > 1,
  video_codec_h264: v?.codec_name === 'h264',
  resolution_ok: (v?.width ?? 0) >= 480
};
const pass = Object.values(checks).every(Boolean);
writeFileSync('projects/current/qa_report.json', JSON.stringify({
  file, size_bytes: size, duration, computed_bitrate: computedBitrate,
  ffprobe_bit_rate: probe.format?.bit_rate, checks, pass,
  note: 'bitrate informational only for skeleton test; raise threshold when real content is rendered',
  ts: new Date().toISOString()
}, null, 2));
console.log('QA', pass ? 'PASS' : 'FAIL', JSON.stringify(checks), 'size=' + size + 'B', 'bitrate=' + computedBitrate + 'bps');
process.exit(pass ? 0 : 1);
