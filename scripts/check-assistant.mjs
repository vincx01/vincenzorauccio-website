/**
 * Verifica dell'assistente contro il backend locale.
 *
 * Invia le domande di collaudo all'endpoint configurato (default
 * http://127.0.0.1:8787) e stampa esito, risposta e fonti. Esce con codice 1
 * se una richiesta fallisce, così il controllo può essere usato in CI.
 */
const base = process.env.ASSISTANT_URL ?? 'http://127.0.0.1:8787'

const questions = [
  { locale: 'it', text: 'Chi è Vincenzo Rauccio?' },
  { locale: 'it', text: 'Qual è il suo percorso professionale?' },
  { locale: 'it', text: 'Di cosa si occupa in PwC Italy?' },
  { locale: 'it', text: 'Quali sono le sue competenze in Blockchain e Digital Assets?' },
  { locale: 'it', text: 'Puoi descrivere il progetto Synclin?' },
  { locale: 'it', text: 'Quali riconoscimenti ha ottenuto Synclin?' },
  { locale: 'it', text: 'Come posso contattare Vincenzo?' },
  { locale: 'en', text: "What is Vincenzo Rauccio's professional background?" },
  { locale: 'en', text: 'What are his main areas of expertise?' },
]

let failures = 0

for (const [index, question] of questions.entries()) {
  const started = Date.now()
  try {
    const response = await fetch(`${base}/api/assistant`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        locale: question.locale,
        messages: [{ role: 'user', content: question.text }],
      }),
    })
    const payload = await response.json().catch(() => null)
    const elapsed = ((Date.now() - started) / 1_000).toFixed(1)

    console.log(`\n${index + 1}. [${question.locale}] ${question.text}`)
    console.log(`   HTTP ${response.status} · ${elapsed}s`)

    if (!response.ok) {
      failures += 1
      console.log(`   errore: ${payload?.error ?? 'unknown'} — ${payload?.message ?? ''}`)
      continue
    }

    console.log(`   ${String(payload?.reply ?? '').replace(/\n/g, '\n   ')}`)
    const sources = Array.isArray(payload?.sources) ? payload.sources : []
    console.log(`   fonti: ${sources.map((source) => source.path).join(', ') || '—'}`)
  } catch (error) {
    failures += 1
    console.log(`\n${index + 1}. [${question.locale}] ${question.text}`)
    console.log(`   errore di rete: ${error instanceof Error ? error.message : String(error)}`)
  }
}

console.log(`\n${questions.length - failures}/${questions.length} richieste completate.`)
process.exit(failures === 0 ? 0 : 1)
