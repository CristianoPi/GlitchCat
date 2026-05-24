  # Dataset — Progetto glitch🐈‍⬛

## Obiettivo

Questa cartella contiene sample reali acquisiti tramite la Mobile Capture Probe.

I sample servono a sviluppare e validare il futuro motore di simulazione analogica/circuit bending partendo dall'output reale della camera mobile.

## Principio

Non usare immagini casuali da web come base principale del modello.

Il dataset deve essere raccolto da device reali:

- Android fisico;
- iPhone fisico in fase successiva.

## Struttura consigliata

```text
datasets/
  camera-probe/
    android/
      daylight/
      indoor-led/
      low-light/
      motion/
      front-camera/
    iphone/
      daylight/
      indoor-led/
      low-light/
      motion/
      front-camera/
```

## File per sample

Ogni sample deve avere:

```text
sample_<timestamp>.jpg
sample_<timestamp>.json
```

I due file devono condividere lo stesso id.

## Metadata JSON minimo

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

## Protocollo minimo Android

Raccogliere almeno:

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

## Note di raccolta

Per ogni sessione annotare:

- device;
- sistema operativo;
- camera usata;
- condizione luce;
- eventuali problemi;
- presenza di motion blur;
- comportamento EXIF;
- orientamento immagine;
- eventuale compressione visibile.

## Cosa osservare

Durante la raccolta osservare:

- risoluzione reale;
- orientamento;
- rumore in low light;
- sharpening;
- HDR/computational look;
- gestione luci LED;
- pelle;
- alte frequenze/dettagli fini;
- differenze front/back camera.

## Uso futuro

Il dataset verrà usato per:

- Web Lab;
- Camera Output Adapter;
- test dei potenziometri virtuali;
- confronto Android/iPhone;
- sviluppo motore foto;
- validazione estetica.
