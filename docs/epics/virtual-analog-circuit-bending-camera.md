# Epica — Virtual Analog Circuit Bending Camera

## Obiettivo

Realizzare un'app mobile creativa che simuli una camera analogica circuit-bent tramite un motore modulare di elaborazione del segnale.

L'app non deve applicare semplici filtri glitch sopra l'immagine. Deve simulare digitalmente il comportamento di un circuito video analogico modificato tramite potenziometri, accoppiamenti tra segnali, instabilità di alimentazione e alterazioni della forma d'onda.

## Strategia

Prima implementare foto, poi video.

La prima fase non è il motore ma la **Mobile Capture Probe**, necessaria per raccogliere l'output reale della camera mobile.

## Pipeline concettuale

```text
camera mobile processed output
→ Camera Output Adapter
→ segnale analogico virtuale
→ circuito virtuale
→ decoder virtuale
→ immagine finale
```

## Moduli futuri

- Drive / Gain
- Bias / Clamp
- Capacitance / RC
- Sync Lock
- Chroma Phase
- Voltage Starve
- Feedback
- Crosstalk / Patch Matrix

## MVP futuro foto

Il primo MVP creativo, successivo alla Probe, dovrà permettere:

- scatto foto;
- conversione in segnale virtuale;
- potenziometri principali;
- preview risultato;
- export immagine processata;
- salvataggio preset.

## Roadmap sintetica

1. Documentazione e workflow AI.
2. Mobile Capture Probe.
3. Dataset reale Android/iPhone.
4. Web Lab.
5. Engine foto.
6. Mobile Photo Prototype.
7. Video realtime.
8. Patch matrix avanzata.
