/**
 * Backend di sviluppo per l'assistente AI.
 *
 * Esegue gli stessi handler condivisi usati dal Worker Cloudflare e dalle
 * funzioni Vercel Edge, così il comportamento locale è identico a quello di
 * produzione. Serve solo in locale: in produzione l'API è il Worker o
 * `api/assistant.ts` su Vercel. Bun carica automaticamente `.env`.
 */
import { handleAssistantRequest, handleFeedbackRequest } from '../src/ai/http.ts'

const port = Number(process.env.ASSISTANT_DEV_PORT ?? 8787)
const model = process.env.OPENAI_MODEL?.trim() || 'gpt-5.4-mini'

const env = {
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  OPENAI_MODEL: process.env.OPENAI_MODEL,
  OPENAI_BASE_URL: process.env.OPENAI_BASE_URL,
  ASSISTANT_FEEDBACK_WEBHOOK_URL: process.env.ASSISTANT_FEEDBACK_WEBHOOK_URL,
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })
}

Bun.serve({
  hostname: '127.0.0.1',
  port,
  async fetch(request) {
    const { pathname } = new URL(request.url)

    if (pathname === '/api/assistant') return handleAssistantRequest(request, env)
    if (pathname === '/api/assistant-feedback') return handleFeedbackRequest(request, env)
    if (pathname === '/api/health') {
      return json({ ok: true, model, configured: Boolean(env.OPENAI_API_KEY?.trim()) })
    }
    if (pathname === '/api/geo') return json({ country: null })

    return json({ error: 'not_found' }, 404)
  },
})

console.log(
  `[dev-api] http://127.0.0.1:${port} · model ${model} · API key ${
    env.OPENAI_API_KEY?.trim() ? 'configured' : 'MISSING'
  }`,
)
