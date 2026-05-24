# ARCHITECTURE — Progetto glitch🐈‍⬛

## 1. Architettura generale del progetto

Il progetto deve evolvere per livelli.

```text
Mobile Capture Probe
        ↓
Dataset reale camera mobile
        ↓
Dataset / Image Inspector
        ↓
Web Lab per sviluppo modello
        ↓
Virtual Analog Circuit Engine
        ↓
Mobile Photo Prototype
        ↓
Mobile Video Prototype
        ↓
App finale modulare
```

## 2. Architettura concettuale finale

L'app finale non deve applicare filtri direttamente all'immagine, ma deve simulare una pipeline analogica virtuale.

```text
[Mobile Camera Output]
        ↓
[Camera Output Adapter]
        ↓
[Virtual Analog Video Encoder]
        ↓
[Virtual Circuit Modules]
        ↓
[Virtual Decoder]
        ↓
[Preview / Export / Recording]
```

## 3. Camera Output Adapter

### Responsabilità

Trasformare l'output reale della camera mobile in una rappresentazione normalizzata utile al motore.

Input possibili:

```text
JPEG
HEIC
RGBA bitmap
YUV frame
preview texture
```

Output concettuale:

```text
Y
C_amp
C_phase
H_RAMP
V_RAMP
SYNC sintetico
NOISE stimato/generato
VCC virtuale
```

### Nota importante

L'adapter non recupera il segnale grezzo del sensore. Ricodifica l'immagine già processata in un segnale analogico virtuale.

## 4. Virtual Analog Video Encoder

### Responsabilità

Costruire una rappresentazione ispirata a un segnale video analogico.

Per ogni immagine/frame genera segnali virtuali:

```text
Y        luminanza
C_amp    ampiezza colore
C_phase  fase colore
SYNC     impulso sync sintetico
H_RAMP   scansione orizzontale
V_RAMP   scansione verticale
NOISE    sorgente rumore
```

Per il primo motore foto non serve simulare perfettamente NTSC/PAL. Serve una rappresentazione coerente e controllabile.

## 5. Virtual Circuit Modules

I moduli simulano comportamenti elettronici plausibili.

### Drive / Gain

Simula amplificazione del segnale.

```text
Vout = saturate(Vin * gain)
```

Effetti attesi:

- clipping;
- contrasto instabile;
- perdita dettaglio;
- interferenze su chroma/sync a valori estremi.

### Bias / Clamp

Simula offset DC e riferimento del nero.

```text
Vout = Vin + bias
```

Effetti attesi:

- nero sollevato;
- immagine lavata;
- perdita di separazione tra immagine e sync;
- potenziale instabilità del decoder virtuale.

### Capacitance / RC

Simula una rete resistenza-condensatore.

```text
tau = R * C
y[n] = y[n-1] + alpha * (x[n] - y[n-1])
```

Effetti attesi:

- smear lungo direzione di scansione;
- perdita alte frequenze;
- scie;
- bleeding cromatico.

### Sync Lock

Simula soglia e stabilità del comparatore di sincronismo.

```text
sync_detected = waveform < threshold
```

Effetti attesi:

- tearing;
- slittamenti;
- rolling;
- perdita temporanea di lock.

### Chroma Phase

Simula fase/ampiezza della crominanza.

Effetti attesi:

- hue analogico;
- rainbow artifacts;
- colore instabile;
- bleeding colore.

### Voltage Starve

Simula sottoalimentazione del circuito.

```text
VCC = nominal - sag + ripple + noise
```

Effetti attesi:

- rumore aumentato;
- soglie instabili;
- gain variabile;
- flicker;
- dropout simulato.

### Feedback

Simula memoria/ricircolo del segnale.

Effetti attesi:

- ghosting;
- scie;
- accumulo;
- auto-interferenza.

### Crosstalk / Patch Matrix

Permette accoppiamenti tra segnali.

Esempi:

```text
Y → SYNC
C → Y
NOISE → C
FB → VCC
H_RAMP → C_PHASE
VCC → SYNC
```

## 6. Virtual Decoder

### Responsabilità

Ricostruire l'immagine finale partendo dai segnali deformati.

Il decoder può essere volutamente imperfetto:

- soglia sync instabile;
- black level non perfetto;
- chroma phase drift;
- sample position disturbata;
- line displacement emergente.

Il glitch deve emergere dalla decodifica instabile, non da overlay estetici.

## 7. Architettura della Mobile Capture Probe

La Probe è molto più semplice:

```text
Expo App
  ↓
expo-camera preview
  ↓
takePictureAsync
  ↓
copy JPG in documentDirectory/dataset
  ↓
write JSON metadata
  ↓
show last sample
  ↓
share/export JPG and JSON
```

### Dipendenze

```text
expo-camera
expo-file-system
expo-sharing
expo-media-library
```

### Directory dati

```text
FileSystem.documentDirectory/dataset/
```

### File generati

```text
sample_<timestamp>.jpg
sample_<timestamp>.json
```

## 8. Struttura repo consigliata

Struttura iniziale:

```text
progetto-glitch/
  docs/
    PROJECT_CONTEXT.md
    ARCHITECTURE.md
    DECISIONS.md
    AI_WORKFLOW.md
    epics/
    issues/
    prompts/
    research/
  apps/
    mobile-capture-probe/
  datasets/
    README.md
```

Struttura minima accettabile nella prima fase:

```text
progetto-glitch/
  docs/
  mobile-capture-probe/
```

## 9. Roadmap tecnica

### Fase 0 — Documentation & governance

Output:

- `PROJECT_CONTEXT.md`
- `ARCHITECTURE.md`
- `DECISIONS.md`
- `AI_WORKFLOW.md`
- issue e prompt per Codex

### Fase 1 — Mobile Capture Probe

Output:

- app Expo funzionante;
- test Android fisico;
- JPG + JSON per ogni scatto;
- export/share.

### Fase 2 — Dataset Protocol

Output:

- schema dataset;
- protocollo acquisizione;
- primi sample Android;
- successivi sample iPhone.

### Fase 3 — Dataset Inspector

Output:

- tool per visualizzare immagini e metadata;
- controllo dimensioni;
- controllo EXIF;
- eventuali istogrammi.

### Fase 4 — Web Lab

Output:

- laboratorio su browser;
- caricamento sample reali;
- potenziometri virtuali;
- salvataggio preset.

### Fase 5 — Photo Engine

Output:

- Camera Output Adapter;
- moduli Drive, Bias, RC, Chroma, Voltage;
- export immagine processata.

### Fase 6 — Mobile Photo Prototype

Output:

- scatto foto;
- processing tramite engine;
- preview risultato;
- save/export.

### Fase 7 — Video Prototype

Output:

- camera realtime;
- processing GPU;
- preview;
- recording.

## 10. Rischi architetturali

### Rischio 1 — Prototipare su immagini non realistiche

Mitigazione:

- usare dataset raccolto dalla Probe;
- evitare immagini casuali dal web come fonte principale.

### Rischio 2 — Confondere filtro e circuito

Mitigazione:

- ogni knob deve avere una spiegazione elettronica;
- documentare formule/parametri fisici simulati.

### Rischio 3 — Duplicare troppo presto Android/iOS nativo

Mitigazione:

- partire con Expo per foto;
- passare al nativo solo quando video/performance lo richiede.

### Rischio 4 — AI che aggiunge feature fuori scope

Mitigazione:

- issue piccole;
- prompt chiari;
- review diff;
- `AI_WORKFLOW.md`.

### Rischio 5 — Test insufficienti su device reale

Mitigazione:

- ogni issue mobile deve avere test manuali su hardware fisico;
- documentare device, OS e risultato.
