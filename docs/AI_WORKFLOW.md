# AI_WORKFLOW — Regole per sviluppo con agenti AI

## 1. Scopo del documento

Questo documento definisce come usare ChatGPT, Codex e altri agenti AI nel progetto.

Obiettivo:

```text
AI produce output utili e verificabili.
Gli sviluppatori mantengono controllo su architettura, scope e test reali.
```

## 2. Regola principale

Gli agenti AI devono lavorare su task piccoli, definiti e verificabili.

Non chiedere:

```text
Costruisci tutta l'app.
```

Chiedere:

```text
Implementa la issue docs/issues/mobile-capture-probe.md.
Non aggiungere nulla fuori scope.
```

## 3. File da leggere prima di lavorare

Ogni agente deve leggere:

```text
docs/PROJECT_CONTEXT.md
docs/ARCHITECTURE.md
docs/DECISIONS.md
docs/AI_WORKFLOW.md
la issue specifica
```

Se un agente non ha letto questi file, non deve modificare il codice.

## 4. Ruoli consigliati degli agenti

### Product / Issue Writer

Uso consigliato: ChatGPT.

Compiti:

- trasformare idee in epiche;
- scrivere issue;
- definire acceptance criteria;
- ridurre scope;
- chiarire esclusioni.

### Developer Agent

Uso consigliato: Codex.

Compiti:

- implementare issue;
- modificare codice;
- aggiornare README;
- installare dipendenze;
- eseguire controlli locali.

### Reviewer Agent

Uso consigliato: ChatGPT o Codex.

Compiti:

- leggere diff;
- trovare bug;
- verificare acceptance criteria;
- segnalare scope creep;
- controllare TypeScript e edge case.

### Tester Agent

Uso consigliato: ChatGPT per checklist, umani per hardware.

Compiti:

- creare test manuali;
- preparare protocolli device;
- classificare bug.

### Research / Architecture Agent

Uso consigliato: ChatGPT con web quando serve.

Compiti:

- valutare stack;
- chiarire limiti Expo/native;
- ricercare documentazione aggiornata;
- proporre ADR.

## 5. Workflow Git consigliato

Per ogni issue:

```bash
git checkout main
git pull
git checkout -b feat/nome-issue
```

Poi avviare Codex sul branch.

Dopo le modifiche:

```bash
git diff
npm run typecheck
npx expo start
```

Poi test manuale su device.

Solo dopo:

```bash
git add .
git commit -m "feat: implement mobile capture probe"
git push origin feat/nome-issue
```

Aprire PR e fare review.

## 6. Regole anti-caos

1. Una issue = un branch.
2. Una issue = uno scope chiaro.
3. Nessun merge senza test manuale.
4. Nessun agente modifica `main` direttamente.
5. Nessun refactor ampio insieme a una feature.
6. Ogni decisione tecnica va in `DECISIONS.md`.
7. Ogni prompt importante va salvato in `docs/prompts/`.
8. Ogni bug reale diventa issue.
9. Le feature AI-generated vanno sempre reviewate.
10. L'hardware reale è la fonte di verità per camera/mobile.

## 7. Cosa gli agenti non devono fare

Gli agenti non devono:

- aggiungere feature non richieste;
- implementare video se la issue riguarda foto;
- implementare glitch nella Capture Probe;
- introdurre backend non richiesti;
- introdurre autenticazione;
- riscrivere architettura senza ADR;
- cambiare stack senza decisione;
- ignorare test manuali;
- rimuovere documentazione di contesto;
- fare refactor estesi insieme a bugfix piccoli.

## 8. Prompt base per implementare una issue

```text
Leggi prima:
- docs/PROJECT_CONTEXT.md
- docs/ARCHITECTURE.md
- docs/DECISIONS.md
- docs/AI_WORKFLOW.md
- la issue specifica

Lavora solo sulla issue indicata.

Non aggiungere funzionalità fuori scope.
Non fare refactor non richiesti.
Non implementare video, glitch o backend se non richiesto.
Mantieni il codice semplice e verificabile.
Aggiorna README solo se cambia setup o uso.

Alla fine riassumi:
- file creati/modificati
- comandi da eseguire
- test manuali da fare
- eventuali limiti o dubbi
```

## 9. Prompt base per review

```text
Fai review della diff rispetto alla issue.

Controlla:
- acceptance criteria;
- bug;
- edge case;
- scope creep;
- errori TypeScript;
- error handling;
- README;
- test manuali mancanti.

Non proporre refactor non necessari.
Classifica i problemi in:
- blocking;
- important;
- minor.
```

## 10. Prompt base per bugfix

```text
Leggi il bug report e la issue collegata.
Correggi solo il bug descritto.
Non fare refactor non richiesti.
Non aggiungere feature.
Aggiorna test o README solo se necessario.
Alla fine riassumi causa, fix e verifica.
```

## 11. Prompt base per aggiornare documentazione

```text
Aggiorna solo la documentazione indicata.
Mantieni coerenza con:
- PROJECT_CONTEXT.md
- DECISIONS.md
- ARCHITECTURE.md

Non modificare codice.
Non introdurre decisioni nuove senza aggiungerle anche a DECISIONS.md.
```

## 12. Come lavorare con Codex sulla Mobile Capture Probe

Prompt operativo:

```text
Leggi:
- docs/PROJECT_CONTEXT.md
- docs/AI_WORKFLOW.md
- docs/DECISIONS.md
- docs/issues/mobile-capture-probe.md

Implementa solo la Mobile Capture Probe.

Ambiente:
- sviluppo su macOS
- test su telefono Android fisico via Expo Go
- Expo + React Native + TypeScript

Non implementare glitch, video, backend o filtri.

Alla fine:
- mostra file modificati
- indica comandi per avviare
- indica checklist test manuali
```

## 13. Review umana obbligatoria

Prima di merge, una persona deve controllare:

- diff;
- app su device fisico;
- README;
- acceptance criteria;
- eventuali bug.

La review AI è utile ma non sostituisce il test reale.

## 14. Gestione bug

Ogni bug reale deve diventare una issue con:

```text
Titolo
Contesto
Comportamento atteso
Comportamento attuale
Device
Passi per riprodurre
Log/screenshot se disponibili
Acceptance criteria
```

Template breve:

```md
# Bug — Titolo

## Contesto

## Atteso

## Attuale

## Device

## Passi per riprodurre

## Acceptance criteria
```

## 15. Cosa fare dopo ogni issue

Alla fine di ogni issue:

1. aggiornare README se necessario;
2. aggiornare `DECISIONS.md` se è stata presa una decisione;
3. aggiungere eventuali bug emersi;
4. verificare che non ci siano feature fuori scope;
5. scrivere breve nota di test manuale.

## 16. Standard di qualità

Ogni contributo AI-assisted deve essere:

- piccolo;
- leggibile;
- reversibile;
- testabile;
- collegato a issue;
- coerente con le decisioni;
- senza scope creep.
