# Sito Meditazione Buddhista Analitica

Il sito attuale su Squarespace resta online fino al passo 5. Le voci dei menu possono cambiare leggermente.

## 1. Metti i file su GitHub

1. Crea un account su github.com e un nuovo repository, anche privato, chiamato `meditazione-buddhista-analitica`.
2. Nel repository vuoto scegli "uploading an existing file" e trascina **il contenuto** della cartella estratta dallo zip. Conferma con "Commit changes".
3. Controlla che nell'elenco ci sia `.pages.yml`. I file che iniziano con un punto sono nascosti sul computer e possono sfuggire. Se manca: "Add file" → "Create new file", nome `.pages.yml`, e incolla il contenuto di `configurazione-editor.txt`.

## 2. Pubblica su Netlify

1. Entra su netlify.com con l'account GitHub e scegli il piano Free.
2. "Add new project" → "Import an existing project" → GitHub → il repository. Le impostazioni sono già nel file `netlify.toml`: conferma.
3. Se il progetto risulta privato, rendilo pubblico. Avrai un indirizzo di prova come `nome-progetto.netlify.app`.

## 3. Attiva il modulo di iscrizione

1. In Netlify apri "Forms" e scegli "Enable form detection".
2. Pubblica di nuovo: "Deploys" → "Trigger deploy".
3. In "Forms" → "Submission notifications" aggiungi l'email che deve ricevere le iscrizioni. Arriva un messaggio di conferma: senza la conferma, le notifiche non partono.
4. Invia un'iscrizione di prova dal sito.

## 4. Attiva l'editor

1. Vai su pagescms.org, apri l'app ed entra con GitHub.
2. Autorizza il repository e aprilo. Trovi Eventi, Corsi, Biografia, Informativa privacy e Testi della home.

Ogni salvataggio pubblica il sito in un paio di minuti e consuma 15 dei 300 crediti mensili di Netlify: circa 20 salvataggi al mese. Compila quindi tutta la scheda prima di salvare.

- **Nuovo evento:** Eventi → nuova voce. Dopo l'ultimo giorno sparisce da solo dagli elenchi.
- **Pausa di un corso:** riempi "In pausa fino al". L'avviso scompare da solo quel giorno.
- **Nascondere una scheda:** spegni "Visibile sul sito".

## 5. Sposta il dominio

Prima completa l'informativa privacy (i punti con `______`), togli la riga "Bozza da completare" e prova tutto sull'indirizzo di prova.

1. In Netlify, "Domain management" → aggiungi `www.meditazionebuddhistaanalitica.net` e impostalo come principale.
2. In Squarespace, "Domini" → il dominio → DNS. Annota o fotografa i record presenti.
3. Togli i record predefiniti di Squarespace per il sito e aggiungi:

| Tipo | Host | Valore |
|---|---|---|
| A | @ | 75.2.60.5 |
| CNAME | www | nome-progetto.netlify.app |

**Non toccare i record MX e TXT**, se ci sono: servono alla posta. Se Netlify mostra valori diversi, usa quelli di Netlify. Il passaggio può richiedere fino a 48 ore.

## 6. Disdici Squarespace

Quando il nuovo sito risponde sul dominio e il modulo funziona, disattiva il rinnovo **del solo piano del sito**. Il dominio deve restare attivo e rinnovarsi. Prima di disdire, esporta le iscrizioni ricevute.

## Per chi sviluppa

`npm install`, poi `npm start` per l'anteprima e `npm run build` per generare `_site`. Eleventy 3, contenuti in `src/eventi` e `src/corsi`.
