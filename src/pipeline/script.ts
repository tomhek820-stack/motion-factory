import { writeFileSync, readFileSync } from 'node:fs';
import { chatJSON } from '../lib/llm.js';
interface Scene { id: number; text: string; visual: string; duration_s: number; }
async function main() {
  const brief: any = JSON.parse(readFileSync('projects/current/brief.json', 'utf8'));
  let scenes: Scene[];
  try {
    const out = await chatJSON<{ scenes: Scene[] }>({
      system: 'أنت كاتب سيناريو عربي محترف لفيديوهات Motion Graphics قصيرة. أرجع JSON فقط بدون أي نص إضافي.',
      user: 'اكتب سيناريو فيديو مدته ' + brief.duration + ' ثانية عن: ' + brief.idea + '\nالجمهور: ' + brief.audience + '\nالنبرة: ' + brief.tone + '\nالنقاط الأساسية: ' + (brief.key_points || []).join(' | ') + '\n\nالقواعد الصارمة:\n- 5 إلى 7 مشاهد\n- كل جملة عربية فصحى مبسطة، ≤ 14 كلمة\n- مجموع duration_s = ' + brief.duration + ' بالضبط\n- كل مشهد له وصف بصري موجز (visual) يذكر حركة أو عنصر\n- أرجع: {"scenes":[{"id":1,"text":"...","visual":"...","duration_s":8}]}',
      max_tokens: 1500,
    });
    scenes = out.scenes;
    console.log('✓ LLM script succeeded (' + scenes.length + ' scenes)');
  } catch (e) {
    console.error('⚠ LLM failed, using fallback:', (e as Error).message);
    const per = Math.round(brief.duration / 5);
    scenes = [
      { id: 1, text: 'هل تعرف أن أداة واحدة قد تغير طريقة عملك؟', visual: 'سؤال على الشاشة، حركة text-stagger', duration_s: per },
      { id: 2, text: 'المشكلة أن المهام البرمجية تستهلك وقتًا طويلًا.', visual: 'بطاقة مشكلة، لون أحمر', duration_s: per },
      { id: 3, text: 'الحل أداة ذكية تعمل معك داخل المحرر.', visual: 'أيقونة أداة، camera-push', duration_s: per },
      { id: 4, text: 'تكتب ما تريد، فتقترح عليك الكود مباشرة.', visual: 'محاكاة UI، كتابة حرفية', duration_s: per },
      { id: 5, text: 'جرّبها اليوم، وشاركنا النتيجة.', visual: 'CTA على الشاشة، zoom-in', duration_s: per },
    ];
  }
  writeFileSync('projects/current/script.json', JSON.stringify({ scenes }, null, 2));
  const md = ['# Script', '', '> Idea: ' + brief.idea, ''];
  for (const s of scenes) md.push('## Scene ' + s.id + ' (' + s.duration_s + 's)', '', s.text, '', '> Visual: ' + s.visual, '');
  writeFileSync('projects/current/script.md', md.join('\n'));
  console.log('✓ script.json + script.md written');
}
main().catch(e => { console.error(e); process.exit(1); });
