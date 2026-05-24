# Issue — Mobile Capture Probe

## Obiettivo

Realizzare una mini app mobile cross-platform per acquisire foto reali da fotocamera Android/iOS e salvarle insieme a metadati minimi, così da costruire un dataset realistico per lo sviluppo del motore di simulazione analogica/circuit bending.

Questa app **non deve applicare effetti o filtri**.  
Serve solo a capire e raccogliere l'output reale della camera mobile.

## Contesto

Il progetto finale vuole simulare una camera analogica circuit-bent.

Tuttavia l'app mobile non riceve il segnale grezzo del sensore, ma un'immagine già processata dalla pipeline della fotocamera:

```text
sensore
→ demosaic
→ white balance
→ exposure
→ noise reduction
→ sharpening
→ tone mapping
→ compressione/formato
→ app
```

Per evitare di sviluppare un modello su immagini non rappresentative, dobbiamo prima costruire una **Mobile Capture Probe**.

La Probe deve permettere di raccogliere foto reali da:

- Android fisico;
- iPhone in fase successiva;
- diverse condizioni di luce/scena;
- camera frontale e posteriore;
- risoluzioni e metadati realmente disponibili.

## Ambiente

- Sviluppo principale da macOS.
- Test iniziale su telefono Android fisico.
- Avvio tramite Expo Go.
- Base cross-platform per futuro test iPhone.

## Scope

### Incluso

- App Expo / React Native / TypeScript.
- Preview live della fotocamera.
- Permessi camera.
- Scatto foto.
- Salvataggio immagine in directory interna app.
- Creazione JSON metadata associato.
- Possibilità di esportare/condividere JPG.
- Possibilità di esportare/condividere JSON.
- Campo manuale `condition`.
- Campo manuale `notes`.
- Switch camera front/back.
- Visualizzazione ultimo sample acquisito.

### Escluso

- Filtri glitch.
- Simulazione analogica.
- Processing immagine.
- Video.
- Registrazione audio.
- Upload automatico cloud.
- UI definitiva.
- Preset.
- Patch matrix.
- Backend.
- Autenticazione.

## Stack tecnico

Usare:

```text
Expo
React Native
TypeScript
expo-camera
expo-file-system
expo-sharing
expo-media-library
```

Setup atteso:

```bash
npx create-expo-app@latest mobile-capture-probe --template blank-typescript
cd mobile-capture-probe
npx expo install expo-camera expo-file-system expo-sharing expo-media-library
```

## Funzionalità richieste

### 1. Permessi camera

L'app deve:

- chiedere il permesso camera all'avvio;
- mostrare messaggio se il permesso non è concesso;
- permettere all'utente di richiedere il permesso;
- non mostrare crash se il permesso viene negato.

### 2. Preview camera

L'app deve mostrare una preview live della fotocamera.

Requisiti:

- default camera: posteriore;
- possibilità di passare a camera frontale;
- gestione stato `onCameraReady`;
- impedire lo scatto se la camera non è pronta.

### 3. Scatto foto

L'app deve permettere lo scatto di una foto tramite bottone.

Requisiti:

- usare qualità massima disponibile nella prima versione;
- richiedere EXIF se disponibile;
- non applicare processing custom;
- usare output standard della camera fornito dalla libreria;
- gestire errori in modo visibile.

### 4. Salvataggio dataset locale

Ogni scatto deve produrre almeno due file:

```text
sample_<timestamp>.jpg
sample_<timestamp>.json
```

Esempio:

```text
sample_2026-05-24T15-30-12-000Z.jpg
sample_2026-05-24T15-30-12-000Z.json
```

I file devono essere salvati in una directory interna:

```text
FileSystem.documentDirectory/dataset/
```

La directory deve essere creata automaticamente se non esiste.

### 5. Metadata JSON

Per ogni foto deve essere creato un JSON associato.

Struttura minima:

```json
{
  "id": "sample_2026-05-24T15-30-12-000Z",
  "createdAt": "2026-05-24T15:30:12.000Z",
  "platform": "android",
  "cameraFacing": "back",
  "imageUri": "file:///...",
  "width": 4032,
  "height": 3024,
  "exif": {},
  "condition": "indoor led",
  "notes": "lampada LED calda, soggetto fermo"
}
```

Campi obbligatori:

- `id`
- `createdAt`
- `platform`
- `cameraFacing`
- `imageUri`
- `condition`
- `notes`

Campi opzionali ma desiderati:

- `width`
- `height`
- `exif`

### 6. Campi manuali

L'interfaccia deve includere due campi editabili:

#### Condition

Serve a classificare la scena.

Esempi:

```text
daylight
indoor led
low light
motion
skin
close-up
high contrast
screen/monitor
```

#### Notes

Campo libero per annotazioni.

Esempi:

```text
soggetto in movimento
luce LED visibile
forte rumore nelle ombre
scatto ravvicinato
```

### 7. Preview ultimo sample

Dopo lo scatto, l'app deve mostrare:

- immagine acquisita;
- id sample;
- path locale JPG;
- path locale JSON;
- pulsanti di condivisione/export.

### 8. Export / Share

L'app deve permettere di condividere:

- JPG ultimo sample;
- JSON ultimo sample.

La condivisione può usare il menu nativo del sistema operativo.

Requisiti:

- se non esiste ancora un sample, mostrare messaggio;
- se sharing non è disponibile, mostrare errore leggibile;
- non bloccare l'app.

### 9. Salvataggio in galleria

Funzionalità utile ma non centrale.

L'app può permettere di salvare l'ultimo JPG nella galleria usando `expo-media-library`.

Requisiti:

- chiedere permesso media library;
- gestire permesso negato;
- non dipendere dalla galleria per il dataset principale.

Il dataset principale resta nella directory interna app.

## UI minima

Schermata unica.

Elementi:

```text
Titolo: Mobile Capture Probe

[Preview camera]

[Switch front/back]
[Scatta sample]

Condition:
[input text]

Notes:
[textarea]

Ultimo sample:
[preview immagine]
[id sample]
[path JPG]
[path JSON]
[Condividi JPG]
[Condividi JSON]
[Salva in galleria]
```

Non serve UI rifinita.  
Serve UI chiara e robusta.

## Criteri di accettazione

### Camera

- [ ] L'app chiede il permesso camera.
- [ ] L'app mostra preview live su Android fisico.
- [ ] L'app non permette lo scatto prima che la camera sia pronta.
- [ ] L'utente può cambiare camera front/back.

### Scatto

- [ ] L'utente può scattare una foto.
- [ ] La foto viene salvata nella directory dataset.
- [ ] Il nome file include timestamp o id univoco.
- [ ] Lo scatto non manda in crash l'app.

### Metadata

- [ ] Per ogni foto viene creato un JSON.
- [ ] Il JSON ha lo stesso id della foto.
- [ ] Il JSON contiene almeno id, data, platform, cameraFacing, imageUri, condition, notes.
- [ ] Width/height vengono salvati se disponibili.
- [ ] EXIF viene salvato se disponibile.

### Export

- [ ] L'utente può condividere il JPG.
- [ ] L'utente può condividere il JSON.
- [ ] L'utente può salvare il JPG in galleria se il permesso è concesso.
- [ ] L'app mostra errore leggibile se export/share non è disponibile.

### UX

- [ ] Dopo ogni scatto viene mostrata la preview dell'ultimo sample.
- [ ] Condition e notes vengono inclusi nel metadata.
- [ ] L'app resta utilizzabile anche con permessi negati o errori camera.

## Test manuali richiesti

Eseguire su telefono Android fisico.

### Test 1 — Avvio

- installare Expo Go;
- avviare app con `npx expo start`;
- aprire su Android;
- concedere permesso camera;
- verificare preview.

### Test 2 — Scatto daylight

- condition: `daylight`;
- scattare foto;
- verificare preview;
- condividere JPG;
- condividere JSON;
- controllare contenuto JSON.

### Test 3 — Scatto indoor LED

- condition: `indoor led`;
- scattare foto;
- verificare file e JSON.

### Test 4 — Scatto low light

- condition: `low light`;
- scattare foto;
- verificare rumore/qualità immagine.

### Test 5 — Movimento

- condition: `motion`;
- muovere leggermente camera o soggetto;
- scattare foto;
- annotare nelle notes.

### Test 6 — Camera frontale

- switch camera;
- condition: `front camera`;
- scattare foto;
- verificare `cameraFacing` nel JSON.

## Dataset minimo da produrre dopo implementazione

Al termine della issue, produrre almeno:

```text
10 sample daylight Android
10 sample indoor LED Android
10 sample low light Android
10 sample motion Android
5 sample front camera Android
```

Totale minimo:

```text
45 JPG + 45 JSON
```

## Output atteso della issue

Alla chiusura della issue devono esistere:

```text
apps/mobile-capture-probe/
```

oppure, se si parte con struttura minima:

```text
mobile-capture-probe/
```

con:

- app Expo funzionante;
- codice TypeScript;
- README minimo con istruzioni avvio;
- test manuali eseguiti su Android fisico;
- almeno alcuni sample reali acquisiti;
- screenshot o nota di verifica del funzionamento.

## Definition of Done

La issue è completata quando:

- l'app gira su Android fisico tramite Expo Go;
- si può scattare una foto;
- vengono creati JPG e JSON associati;
- condition e notes finiscono nel JSON;
- si può condividere JPG e JSON;
- l'ultimo sample è visibile in app;
- il flusso è abbastanza stabile da raccogliere dataset reali;
- non è presente nessun processing/glitch sull'immagine.
