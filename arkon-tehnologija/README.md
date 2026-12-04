# ARKON TEHNOLOGIJA — Web sajt

Arhitektonski i inženjerski portfolio sajt urađen po idejnom rešenju **ARKON TEHNOLOGIJA** (tamna antracit paleta, traka delatnosti, meni sa 5 sekcija i katalog za 20+ projekata).

## Kako zameniti projekte i slike

1. Ubaci fotografije/rendere svojih 20 projekata u folder `assets/images/`.
2. Otvori fajl `data/projects.js` i za svaki projekat izmeni:
   - `title` (naziv projekta),
   - `category` (`arhitektura`, `dizajn`, `inzinjering` ili `grafika`),
   - `year`, `location`, `area`, `status`,
   - `cover` (glavna slika) i `gallery` (niz slika za galeriju),
   - `summary` i `details` (opis projekta).

## Pokretanje i besplatno postavljanje online

- **Lokalno:** Dovoljno je dvokliknuti na `index.html` ili pokrenuti bilo koji statički server.
- **GitHub Pages / Vercel / Netlify:** Samo okači ovaj folder na GitHub repozitorijum i uključi GitHub Pages (ili poveži repo na Vercel) — nema nikakvog build koraka.
