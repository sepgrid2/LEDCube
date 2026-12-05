# CuboLED

Cubo di luci LED 8×8: liquido che reagisce al mouse e al dito, 5 espressioni, chat con l'API di Gemini e voce da droide (suoni sintetizzati, nessun file audio).

## Cosa c'è nella cartella

| File | A cosa serve |
|---|---|
| `index.html` | La pagina (tutto in un solo file, nessuna libreria esterna) |
| `favicon.ico`, `favicon-16.png`, `favicon-32.png` | Icona nella scheda del browser |
| `apple-touch-icon.png` | Icona quando la pagina è aggiunta alla Home dell'iPhone |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Icone dell'app (Android / installazione) |
| `og-image.png` | Immagine di anteprima quando condividi il link (WhatsApp, Telegram, social) |
| `manifest.webmanifest` | Permette di "installare" la pagina; su Android la blocca in verticale |
| `_headers` | Intestazioni di sicurezza e cache per Cloudflare |
| `functions/api/chat.js` | Ponte verso Gemini che tiene la chiave segreta sul server |

## Pubblicare su Cloudflare Pages

1. Metti tutta la cartella in un repository GitHub (la cartella `functions` deve stare nella radice).
2. Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → scegli il repository.
3. **Build command**: lascia vuoto. **Build output directory**: `/` (la radice).
4. Dopo la creazione: **Settings → Variables and Secrets** → aggiungi
   - `GEMINI_API_KEY` come **Secret** (la tua chiave di Google AI Studio)
   - `GEMINI_MODEL` (facoltativo, es. `gemini-2.5-flash-lite`)
5. Fai un nuovo deploy (**Deployments → Retry deployment**) così le variabili vengono lette.

Con questa configurazione la chiave non è mai nella pagina: il browser parla con `/api/chat` e la chiave resta su Cloudflare. Se invece non usi la funzione, puoi inserire la tua chiave dentro la pagina con il tasto ⚙ (resta solo nel tuo browser).

Se carichi i file trascinandoli nella dashboard (Direct Upload), le funzioni potrebbero non essere incluse: in quel caso usa Git oppure `npx wrangler pages deploy .` dalla cartella.

## Da cambiare dopo il primo deploy

Nel `<head>` di `index.html` l'indirizzo dell'immagine di anteprima è `https://cuboled.pages.dev/og-image.png`.
Se il tuo progetto ha un altro nome o un dominio proprio, sostituiscilo (due punti: `og:image` e `twitter:image`).
Per i social serve l'indirizzo completo, quindi senza questa modifica l'anteprima potrebbe non comparire.
Dopo averlo cambiato, controlla l'anteprima con lo strumento di debug del social (Facebook Sharing Debugger, ecc.): le anteprime già viste vengono ricordate.

## Attenzione ai costi

Chiunque apra la pagina può usare la chat, quindi usa la tua quota di Gemini. Consigli:
- imposta un limite di spesa/quota nel tuo progetto Google;
- in Cloudflare aggiungi una regola di **Rate limiting** su `/api/chat`.

## Come cambiare le icone

Le immagini sono state generate dal disegno del cubo. Se vuoi sostituirle, mantieni gli stessi nomi e dimensioni: favicon 32×32, `apple-touch-icon` 180×180, icone app 192 e 512, `og-image` 1200×630.

eccolo


