# L'artiglio del Barone – Consigli & Report (IT)

Sito Next.js con dashboard per consigli di scommesse, KPI (Yield/ROI, Hit Rate, Successo%), grafici Recharts, inserimento manuale, import/export CSV e pannello di controllo per liquidazioni bulk e visibilità Pubblico/VIP/Bozza/Nascosto.

## Avvio

1. **Installazione**:
```bash
npm install
```

2. **Dev server**:
```bash
npm run dev
```
Apri http://localhost:3000

## Note
- Dati salvati in `localStorage`. Pronto per collegare Postgres + API.
- Grafica dark con Tailwind, senza dipendenze aggiuntive (niente shadcn richiesto).
