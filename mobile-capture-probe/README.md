# Mobile Capture Probe

Mini app Expo per raccogliere sample reali dalla camera mobile. La probe salva ogni scatto come coppia `JPG` + `JSON` in `FileSystem.documentDirectory/dataset/`.

## Scope

Incluso:

- preview camera live;
- switch camera front/back;
- scatto foto JPG;
- metadata JSON con `condition`, `notes`, platform, facing, dimensioni ed EXIF se disponibili;
- preview ultimo sample;
- share/export del JPG e del JSON;
- salvataggio opzionale del JPG in galleria.

Escluso:

- video;
- glitch;
- filtri;
- shader;
- processing immagine custom;
- backend;
- autenticazione;
- upload automatico.

## Setup macOS

```bash
cd mobile-capture-probe
npm install
npx expo install expo-camera expo-file-system expo-sharing expo-media-library
```

Le dipendenze sono già dichiarate in `package.json`; i comandi sopra servono per ricreare l'ambiente dopo un clone pulito.

## Avvio con Expo Go su Android fisico

Il progetto e' fissato a Expo SDK 54 per essere compatibile con Expo Go distribuito dal Play Store durante il periodo di transizione delle versioni SDK piu' recenti.

```bash
cd mobile-capture-probe
npx expo start -c
```

Poi:

1. Installa Expo Go sul telefono Android.
2. Metti Mac e telefono sulla stessa rete.
3. Scansiona il QR code mostrato da Expo.
4. Concedi il permesso camera quando richiesto.

Se la rete locale non funziona, avvia con tunnel:

```bash
npx expo start --tunnel
```

## Flusso di raccolta

1. Compila `Condition`.
2. Compila `Notes`.
3. Verifica che la preview camera sia visibile.
4. Usa `Camera: back/front` per cambiare camera.
5. Premi `Scatta`.
6. Controlla la preview dell'ultimo sample.
7. Usa `Share JPG` e `Share JSON` per esportare i file.
8. Facoltativo: usa `Salva JPG in galleria`.

## Test manuali Android

- Avvio app via Expo Go su telefono fisico.
- Permesso camera concesso: la preview appare.
- Permesso camera negato: l'app mostra il messaggio e non crasha.
- Switch front/back: la preview cambia camera.
- Scatto con camera pronta: vengono salvati `sample_<timestamp>.jpg` e `sample_<timestamp>.json`.
- JSON: `id`, `createdAt`, `platform`, `cameraFacing`, `imageUri`, `condition`, `notes` presenti.
- JSON: `width`, `height` ed `exif` presenti quando Expo li espone.
- Preview ultimo sample visibile dopo lo scatto.
- Share JPG apre il menu nativo.
- Share JSON apre il menu nativo.
- Salvataggio JPG in galleria funziona se il permesso media library viene concesso.
- Nessun video, filtro, shader, glitch o processing immagine custom presente nell'app.
