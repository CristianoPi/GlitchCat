# Prompt Codex — Implement Mobile Capture Probe

Devi realizzare la issue **Mobile Capture Probe** per il progetto **Progetto glitch🐈‍⬛**.

## Prima di iniziare

Leggi attentamente:

- `docs/PROJECT_CONTEXT.md`
- `docs/ARCHITECTURE.md`
- `docs/DECISIONS.md`
- `docs/AI_WORKFLOW.md`
- `docs/issues/mobile-capture-probe.md`

Lavora solo sulla issue indicata.

## Contesto

Stiamo sviluppando un'app mobile che in futuro simulerà una camera analogica circuit-bent.

Prima di implementare il motore di simulazione, dobbiamo costruire una mini app mobile per raccogliere foto reali dalla fotocamera del telefono e salvarle insieme a metadati minimi.

Questa app **non deve applicare filtri, glitch o processing custom**. Serve solo a capire qual è l'output reale della camera mobile.

## Ambiente di sviluppo

- Sviluppo da macOS.
- Test iniziale su telefono Android fisico.
- L'app deve essere avviabile tramite Expo Go su Android.
- In futuro dovrà poter girare anche su iPhone.
- Usa Expo + React Native + TypeScript.

## Obiettivo

Creare da zero una app chiamata `mobile-capture-probe` che permetta di:

1. aprire la camera;
2. mostrare preview live;
3. scattare una foto;
4. salvare la foto in una directory dataset interna all'app;
5. creare un file JSON associato con metadati minimi;
6. mostrare l'ultimo sample acquisito;
7. condividere/exportare JPG e JSON;
8. opzionalmente salvare il JPG in galleria;
9. gestire correttamente permessi ed errori.

## Stack richiesto

- Expo
- React Native
- TypeScript
- `expo-camera`
- `expo-file-system`
- `expo-sharing`
- `expo-media-library`

## Comandi iniziali attesi

Se il progetto non esiste, crealo con:

```bash
npx create-expo-app@latest mobile-capture-probe --template blank-typescript
cd mobile-capture-probe
```

Installa le dipendenze:

```bash
npx expo install expo-camera expo-file-system expo-sharing expo-media-library
```

## Requisiti principali

- Camera permission.
- Live camera preview.
- Switch camera front/back.
- Scatto foto con `takePictureAsync`.
- Salvataggio JPG in `FileSystem.documentDirectory/dataset/`.
- Salvataggio JSON metadata associato.
- Campi UI `condition` e `notes`.
- Preview ultimo sample.
- Share JPG.
- Share JSON.
- Salva JPG in galleria opzionale.
- README con setup macOS e test Android fisico.

## Esclusioni tassative

Non implementare:

- video;
- glitch;
- filtri;
- shader;
- simulazione analogica;
- backend;
- autenticazione;
- upload cloud;
- UI complessa;
- refactor non richiesti.

## Acceptance criteria

La feature è accettata se:

- l'app gira su Android fisico tramite Expo Go;
- l'app chiede permesso camera;
- l'app mostra preview live;
- l'utente può cambiare camera front/back;
- l'utente può scattare una foto;
- per ogni foto viene salvato un JPG;
- per ogni foto viene salvato un JSON associato;
- JPG e JSON condividono lo stesso id;
- il JSON contiene condition e notes;
- il JSON contiene width/height se disponibili;
- il JSON contiene EXIF se disponibile;
- l'app mostra preview dell'ultimo sample;
- l'utente può condividere JPG;
- l'utente può condividere JSON;
- l'utente può salvare JPG in galleria se concede permesso;
- nessun filtro/processamento viene applicato all'immagine;
- l'app non va in crash se i permessi sono negati o se la camera non è pronta.

## Output finale richiesto

Alla fine riassumi:

- file creati;
- file modificati;
- comandi per avviare;
- test manuali da eseguire su Android fisico;
- eventuali limiti o note.
