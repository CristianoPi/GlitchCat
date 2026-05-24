# PROJECT_CONTEXT — Progetto glitch🐈‍⬛

## 1. Visione del progetto

Progetto glitch🐈‍⬛ è un'applicazione mobile creativa che vuole simulare il comportamento estetico e tecnico di una camera analogica circuit-bent.

L'obiettivo non è creare una semplice app di filtri glitch, ma costruire un sistema modulare in cui l'utente agisce su potenziometri virtuali che rappresentano modifiche elettroniche plausibili a un circuito video analogico.

Il risultato finale deve essere una camera sperimentale, performativa e modulare, capace di produrre immagini e video instabili, organici e controllabili.

## 2. Principio fondamentale

Il progetto deve sempre rispettare questa distinzione:

```text
NO:
immagine digitale → filtro glitch → output

SÌ:
output reale camera mobile
→ adattatore camera
→ segnale video analogico virtuale
→ circuito virtuale modulato da potenziometri
→ decoder virtuale imperfetto
→ immagine finale
```

Ogni controllo dell'app dovrebbe poter essere spiegato come una modifica elettronica virtuale, non come un effetto grafico generico.

Esempi:

```text
NO: questo knob aggiunge blur
SÌ: questo knob aumenta la costante di tempo di una rete RC

NO: questo knob fa tearing
SÌ: questo knob altera la soglia del comparatore di sync

NO: questo knob cambia colore
SÌ: questo knob modifica fase e ampiezza della crominanza virtuale
```

## 3. Chiarimento importante sull'input camera

L'app mobile non riceve il segnale grezzo analogico del sensore.

Riceve un output già processato dalla pipeline camera del dispositivo:

```text
sensore CMOS
→ demosaic
→ white balance
→ exposure
→ noise reduction
→ sharpening
→ HDR/computational photography
→ color correction
→ gamma/tone mapping
→ formato YUV/RGB/JPEG/HEIC
→ app
```

Quindi il modello non deve fingere di intervenire prima della pipeline camera reale.

Il modello corretto è:

```text
camera mobile processed frame
→ Camera Output Adapter
→ Virtual Analog Video Encoder
→ Virtual Circuit Modules
→ Virtual Decoder
→ processed image/video
```

Questa decisione è fondamentale: il motore simula un circuito analogico virtuale costruito sopra l'output digitale reale della camera mobile.

## 4. Strategia di sviluppo

Il progetto viene sviluppato in fasi progressive:

```text
Fase 0 — Mobile Capture Probe
Fase 1 — Dataset reale Android/iPhone
Fase 2 — Dataset/Web Inspector
Fase 3 — Web Lab per sviluppo modello
Fase 4 — Motore foto condiviso
Fase 5 — Mobile Photo Prototype
Fase 6 — Video realtime
Fase 7 — UI modulare avanzata / patch matrix
```

La priorità attuale è la **Fase 0: Mobile Capture Probe**.

## 5. Perché partire dalle foto

Si parte dalle foto, non dai video, perché:

- è più semplice acquisire e salvare immagini statiche;
- è più facile ispezionare output e metadati;
- è più semplice confrontare risultati tra Android e iPhone;
- permette di sviluppare il modello analogico virtuale senza complessità realtime;
- riduce il rischio tecnico iniziale.

Il video arriverà solo dopo aver validato il comportamento del motore su immagini statiche.

## 6. Obiettivo della Mobile Capture Probe

La Mobile Capture Probe è una mini app mobile cross-platform che serve solo a raccogliere campioni reali dalla fotocamera.

Deve:

- aprire la camera;
- mostrare una preview live;
- scattare foto;
- salvare ogni foto;
- salvare un JSON metadata associato;
- permettere export/share dei file;
- funzionare inizialmente su Android fisico tramite Expo Go;
- essere compatibile in prospettiva con iPhone.

Non deve:

- applicare glitch;
- applicare filtri;
- fare video;
- implementare il motore analogico;
- introdurre backend;
- introdurre autenticazione;
- fare upload automatico.

## 7. Ambiente del team

Il team è composto da due persone.

Setup disponibili:

```text
Persona A:
- macOS
- iPhone
- telefono Android per test

Persona B:
- Windows
- telefono Android
```

Implicazioni:

- macOS può gestire sia sviluppo iOS futuro sia test Android;
- Windows può contribuire su Android, repo, issue, dataset, documentazione e web lab;
- per iOS servirà sempre macOS;
- per camera/GPU/video è necessario testare su device fisici, non solo emulatori.

## 8. Stack attuale consigliato

Per la Mobile Capture Probe:

```text
Expo
React Native
TypeScript
expo-camera
expo-file-system
expo-sharing
expo-media-library
```

Motivo:

- una sola codebase;
- test rapido su Android fisico tramite Expo Go;
- possibile supporto iOS futuro;
- sufficiente per scatto foto e dataset;
- evita codice nativo prematuro.

## 9. Direzione futura del motore

Il motore futuro dovrà modellare segnali virtuali come:

```text
Y          luminanza virtuale
C_amp      ampiezza crominanza
C_phase    fase crominanza
SYNC       sincronismo virtuale
H_RAMP     posizione orizzontale
V_RAMP     posizione verticale
NOISE      rumore virtuale
VCC        alimentazione virtuale
FB         feedback temporale
```

Moduli iniziali previsti:

```text
Drive / Gain
Bias / Clamp
Capacitance / RC
Sync Lock
Chroma Phase
Voltage Starve
Feedback
Crosstalk / Patch Matrix
```

## 10. Cosa deve ricordare ogni agente AI

Ogni agente AI che lavora al progetto deve sapere che:

- il progetto non è una semplice app di filtri;
- la prima fase è solo acquisizione dataset;
- la Probe non deve contenere glitch o processing;
- il modello deve partire da output camera reale;
- le decisioni importanti sono documentate in `docs/DECISIONS.md`;
- le regole operative sono in `docs/AI_WORKFLOW.md`;
- ogni modifica deve essere legata a una issue precisa;
- il test su hardware reale è obbligatorio per feature camera/mobile.

## 11. Stato attuale

Stato corrente desiderato:

```text
1. Preparare documentazione base del progetto.
2. Creare issue Mobile Capture Probe.
3. Creare prompt per Codex.
4. Implementare Mobile Capture Probe.
5. Testare su Android fisico.
6. Raccogliere primo dataset.
```
