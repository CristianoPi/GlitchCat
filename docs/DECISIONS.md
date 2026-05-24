# DECISIONS — Progetto glitch🐈‍⬛

Questo file registra le decisioni tecniche e di prodotto già prese.  
Gli agenti AI e gli sviluppatori devono leggerlo prima di implementare nuove feature.

## ADR-001 — Il progetto non è una semplice app di filtri glitch

### Decisione

L'app deve simulare un circuito video analogico virtuale, non applicare semplici filtri estetici sopra l'immagine.

### Motivazione

L'identità del progetto è il circuit bending analogico. La differenza fondamentale è che il risultato visivo deve emergere da parametri come gain, bias, RC, sync, chroma, voltage e feedback.

### Conseguenze

- Ogni controllo deve essere spiegabile come parametro elettronico.
- Evitare nomi e logiche generiche tipo `glitchAmount` se non sono aggregate di parametri fisici.
- Il motore deve essere modulare.

---

## ADR-002 — Partire dalle foto, non dai video

### Decisione

La prima implementazione deve concentrarsi sulle foto.

### Motivazione

Le foto sono più semplici da acquisire, salvare, ispezionare e processare. Il video realtime introduce complessità di performance, GPU, buffer, recording e sincronizzazione.

### Conseguenze

- La prima app non implementa video.
- Il primo motore lavora su immagini statiche.
- Il video viene rimandato a una fase successiva.

---

## ADR-003 — Prima costruire una Mobile Capture Probe

### Decisione

Prima di sviluppare il motore analogico virtuale bisogna costruire una Mobile Capture Probe.

### Motivazione

L'app non riceve il segnale grezzo della camera, ma un output già processato dalla pipeline mobile. Per sviluppare un modello credibile serve sapere che tipo di immagini riceviamo davvero da Android/iPhone.

### Conseguenze

- La Probe non applica filtri.
- La Probe salva foto e metadata.
- Il dataset reale diventa input per il Web Lab e il motore.

---

## ADR-004 — Il modello parte dall'output reale della camera mobile

### Decisione

Il motore non simula di intervenire sul sensore reale. Parte dal frame/foto già processato dalla camera mobile e lo ricodifica in un segnale analogico virtuale.

### Motivazione

Su mobile non abbiamo accesso semplice e consistente al segnale analogico o raw del sensore attraverso una normale app cross-platform.

### Conseguenze

Pipeline corretta:

```text
processed camera output
→ Camera Output Adapter
→ Virtual Analog Video Encoder
→ Virtual Circuit Modules
→ Virtual Decoder
→ output
```

---

## ADR-005 — Expo / React Native per la Mobile Capture Probe

### Decisione

La Probe viene realizzata con Expo, React Native e TypeScript.

### Motivazione

Il team ha Mac+iPhone+Android e Windows+Android. Expo consente una base cross-platform, sviluppo rapido e test su Android fisico tramite Expo Go.

### Conseguenze

- Usare `expo-camera`, `expo-file-system`, `expo-sharing`, `expo-media-library`.
- Non introdurre moduli nativi custom nella Probe.
- Valutare nativo solo per fasi future video/performance.

---

## ADR-006 — Test su hardware reale obbligatorio

### Decisione

Le feature camera/mobile devono essere testate su device fisico.

### Motivazione

Emulatori/simulatori non rappresentano fedelmente camera, EXIF, file sharing, performance, orientamento e comportamento reale del dispositivo.

### Conseguenze

- Android fisico è target iniziale.
- iPhone fisico diventerà target quando disponibile.
- Ogni issue mobile deve avere checklist di test manuale.

---

## ADR-007 — Dataset reale come base del modello

### Decisione

Il Web Lab e il motore devono essere sviluppati usando sample raccolti dalla Mobile Capture Probe, non immagini casuali.

### Motivazione

Immagini web o screenshot possono avere caratteristiche molto diverse dall'output della camera mobile.

### Conseguenze

- Creare protocollo di raccolta dataset.
- Salvare JPG + JSON metadata.
- Raccogliere diverse condizioni: daylight, indoor LED, low light, motion, front camera.

---

## ADR-008 — AI-first ma issue-driven

### Decisione

AI e agenti verranno usati per scrittura issue, implementazione, review, test planning e documentazione, ma sempre tramite issue piccole e controllate.

### Motivazione

Gli agenti AI sono utili ma possono generare scope creep o introdurre decisioni non richieste.

### Conseguenze

- Ogni task deve avere issue.
- Ogni implementazione deve avvenire su branch.
- Ogni diff deve essere reviewata.
- Le decisioni vanno registrate in questo file.

---

## ADR-009 — Nessun glitch nella Capture Probe

### Decisione

La Mobile Capture Probe non deve implementare glitch, bending, filtri, shader o processing immagine.

### Motivazione

La Probe serve solo a raccogliere input reali. Aggiungere processing confonderebbe i dati.

### Conseguenze

- Qualsiasi PR che introduce effetti nella Probe è fuori scope.
- Il motore analogico verrà implementato in issue successive.

---

## ADR-010 — Codice minimo e stabile prima di UI rifinita

### Decisione

Nelle prime fasi la priorità è stabilità e raccolta dati, non estetica UI.

### Motivazione

La Probe è uno strumento interno di ricerca, non il prodotto finale.

### Conseguenze

- UI semplice ma leggibile.
- Preferire chiarezza a design complesso.
- Evitare animazioni, temi e componenti non necessari.
