const ENDPOINTS = [
  'https://models.github.ai/inference/chat/completions',
  'https://models.inference.ai.azure.com/chat/completions',
];
export async function chatJSON<T>(opts: { system: string; user: string; model?: string; max_tokens?: number; }): Promise<T> {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (!token) throw new Error('No GITHUB_TOKEN available');
  const model = opts.model || 'openai/gpt-4o-mini';
  const body = JSON.stringify({
    model,
    messages: [
      { role: 'system', content: opts.system },
      { role: 'user', content: opts.user },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
    max_tokens: opts.max_tokens ?? 2000,
  });
  let lastErr: unknown;
  for (const url of ENDPOINTS) {
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body,
      });
      if (!r.ok) { lastErr = new Error(url + ' ' + r.status + ': ' + (await r.text()).slice(0, 200)); continue; }
      const data: any = await r.json();
      const content = data.choices?.[0]?.message?.content;
      if (!content) { lastErr = new Error('empty content'); continue; }
      return JSON.parse(content) as T;
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('all endpoints failed');
}
