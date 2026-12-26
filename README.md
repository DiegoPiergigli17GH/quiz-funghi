# Quiz funghi

Applicazione gratuita per prepararsi al riconoscimento delle specie e alle domande del test di abilitazione alla raccolta dei funghi nella Regione Marche.

Si usa dal browser: [https://che-fungo.vercel.app](https://che-fungo.vercel.app).

Se dopo il quiz ti viene voglia di andare a funghi, scrivimi pure. Al massimo ti accompagno. Al minimo ti ricordo di far vedere il cesto al micologo.

## Cosa c’è dentro

- Riconoscimento dalle fotografie: si scrive il nome scientifico.
- Domande di teoria a tre risposte.
- Livelli base, studio ed esame.
- Gruppi di specie, con ricerca per nome volgare, nome scientifico e famiglia.
- Resoconto, ripasso degli errori e conteggio, su quel dispositivo, delle specie e delle domande sbagliate più spesso.

Il codice sta nella cartella `quiz`. Per provarlo in locale:

```sh
python3 -m http.server -d quiz 8765
```

Poi apri `http://127.0.0.1:8765/`.

## Foto e domande

Le fotografie sono quelle della prova di riconoscimento. Su ogni foto resta il nome dell’autore: Marta Falasconi, Romano Montanari, Mauro Faraoni, Bruno Berta, Stefano Cavalli. Le foto sono pubblicate con il consenso degli autori.

Le domande vengono dal test ufficiale della Regione Marche e sono pubblicate con il permesso ricevuto per questa applicazione didattica.

Questo strumento serve a studiare. Non sostituisce il controllo del micologo.

## Licenza

Il codice è sotto licenza MIT. Le fotografie e le domande non sono coperte dalla licenza MIT.
