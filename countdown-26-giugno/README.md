# Countdown Laurea

Questa e una piccola app installabile su iPhone da Safari.

## Configurazione semplice

- Apri l'app.
- Tocca l'icona impostazioni.
- Cambia nome, sottotitolo, data o ora.
- Tocca **Salva**.

I valori iniziali sono nel file `config.js`:

```js
window.COUNTDOWN_CONFIG = {
  title: "Laurea",
  subtitle: "Il giorno della proclamazione",
  targetDate: "2026-06-26",
  targetTime: "00:00",
  locale: "it-IT"
};
```

## Installazione su iPhone

Per aggiungerla alla schermata Home serve aprirla da Safari tramite un indirizzo web HTTPS, per esempio caricando questa cartella su GitHub Pages, Netlify o un hosting simile.

Da Safari:

1. Apri l'indirizzo dell'app.
2. Tocca il pulsante Condividi.
3. Tocca **Aggiungi alla schermata Home**.
4. Conferma con **Aggiungi**.
