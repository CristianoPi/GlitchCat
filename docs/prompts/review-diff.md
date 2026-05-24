# Prompt Codex/ChatGPT — Review diff

Fai review della diff rispetto alla issue indicata.

## File da leggere

- `docs/PROJECT_CONTEXT.md`
- `docs/ARCHITECTURE.md`
- `docs/DECISIONS.md`
- `docs/AI_WORKFLOW.md`
- issue specifica
- diff corrente

## Obiettivo

Verificare che la modifica implementi solo la issue richiesta, senza scope creep.

## Controlla

- Acceptance criteria.
- Bug evidenti.
- Edge case.
- Error handling.
- Permessi.
- TypeScript.
- README.
- Test manuali.
- Scope creep.
- Coerenza con `DECISIONS.md`.

## Classifica i problemi

Usa queste categorie:

### Blocking

Problemi che impediscono merge o test.

### Important

Problemi da risolvere prima possibile ma non necessariamente bloccanti.

### Minor

Pulizia, naming, documentazione, piccoli miglioramenti.

## Vincoli

- Non proporre refactor ampi se non necessari.
- Non proporre feature fuori scope.
- Non cambiare decisioni architetturali.
- Non suggerire glitch/video nella Capture Probe.

## Output atteso

Restituisci:

1. verdetto sintetico;
2. problemi blocking;
3. problemi important;
4. problemi minor;
5. acceptance criteria mancanti;
6. test manuali consigliati;
7. eventuale lista di fix puntuali.
