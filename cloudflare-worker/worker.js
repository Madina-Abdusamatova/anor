// Anor Qizlar — Telegram proxy worker
// Deploy at: https://workers.cloudflare.com
// Add secrets: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID

const ALLOWED_ORIGIN = '*'

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      })
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 })
    }

    let body
    try {
      body = await request.json()
    } catch {
      return new Response('Invalid JSON', { status: 400 })
    }

    const { text } = body
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return new Response('Missing text', { status: 400 })
    }

    const resp = await fetch(
      `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: text.trim() }),
      }
    )

    const data = await resp.json()

    return new Response(JSON.stringify(data), {
      status: resp.ok ? 200 : 502,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
      },
    })
  },
}
