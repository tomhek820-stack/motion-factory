import { writeFileSync, mkdirSync } from 'node:fs';
import { chatJSON } from '../lib/llm.js';
const FALLBACK = {
  language: 'ar',
  audience: 'المستخدمون العرب المهتمون بالتقنية والذكاء الاصطناعي',
  tone: 'احترافي، حيوي، مباشر',
  content_type: 'tool-demo',
  hook: 'هل تعرف أن أداة واحدة قد تغير طريقة عملك؟',
  key_points: ['ما هي الأداة', 'المشكلة التي تحلها', 'كيف تستخدمها', 'مثال عملي'],
  cta: 'جرّبها اليوم وشارك النتيجة',
  visual_direction: 'UI نظيف، أيقونات خطية، حركة كاميرا هادئة، تباين عالٍ',
};
async function main() {
  const idea = process.env.IDEA ?? 'demo idea';
  const platform = process.env.PLATFORM ?? 'TikTok';
  const aspect = process.env.ASPECT ?? '9:16';
  const duration = Number(process.env.DURATION ?? 60);
  let analysis: typeof FALLBACK;
  try {
    analysis = await chatJSON<typeof FALLBACK>({
      system: 'أنت مدير إبداعي لمحتوى تقني عربي. حلل فكرة الفيديو وأرجع JSON فقط بدون أي نص إضافي.',
      user: 'الفكرة: ' + idea + '\nالمنصة: ' + platform + '\nالنسبة: ' + aspect + '\nالمدة: ' + duration + 'ث\n\nأرجع JSON بهذا الشكل بالضبط:\n{"language":"ar","audience":"وصف الجمهور","tone":"النبرة","content_type":"tool-demo|comparison|explainer|ui-walkthrough|data-story","hook":"جملة افتتاحية ≤12 كلمة","key_points":["3 إلى 5 نقاط"],"cta":"دعوة لاتخاذ إجراء","visual_direction":"توجيه بصري موجز"}',
      max_tokens: 800,
    });
    console.log('✓ LLM analysis succeeded');
  } catch (e) {
    console.error('⚠ LLM failed, using fallback:', (e as Error).message);
    analysis = FALLBACK;
  }
  mkdirSync('projects/current', { recursive: true });
  const brief = { idea, platform, aspect, duration, ...analysis, generated_at: new Date().toISOString() };
  writeFileSync('projects/current/brief.json', JSON.stringify(brief, null, 2));
  console.log('✓ brief.json written');
}
main().catch(e => { console.error(e); process.exit(1); });
