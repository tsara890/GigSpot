# GigSpot – Navodila za agenta

## Opis projekta

GigSpot je spletna platforma, ki povezuje lokalne glasbene skupine s koncertnimi prizorišči in organizatorji dogodkov.

- Frontend: React, TypeScript, Vite, Tailwind CSS.
- Backend: Node.js, Express, TypeScript.
- Podatkovna baza: PostgreSQL s Prisma ORM.
- Avtentikacija: JWT v httpOnly piškotkih.
- Testiranje: Vitest.
- Statična analiza kode: Oxlint.

## Ukazi

Vse ukaze izvajaj iz korenskega direktorija projekta.

### Namestitev odvisnosti

- Frontend: `npm --prefix frontend ci`
- Backend: `npm --prefix backend ci`

### Lokalni zagon

- Podatkovna baza: `docker compose up -d`
- Backend: `npm --prefix backend run dev`
- Frontend: `npm --prefix frontend run dev`

Frontend deluje na vratih 5173, backend pa na vratih 3000.

Za začetno nastavitev okolja in podatkovne baze preberi README.md.

### Preverjanje kakovosti kode

- Frontend lint: `npm --prefix frontend run lint`
- Backend lint: `npm --prefix backend run lint`
- Frontend testi: `npm --prefix frontend test`
- Backend testi: `npm --prefix backend test`
- Frontend build: `npm --prefix frontend run build`
- Backend build: `npm --prefix backend run build`

## Struktura projekta

- `frontend/src/pages/` – strani aplikacije.
- `frontend/src/components/` – ponovno uporabne komponente.
- `frontend/src/lib/` – API odjemalec, tipi in pomožne funkcije.
- `frontend/src/auth/` – avtentikacija.
- `frontend/tests/` – testi frontenda.
- `backend/src/routes/` – končne točke REST API.
- `backend/src/middleware/` – avtentikacija in obravnava napak.
- `backend/src/lib/` – skupne pomožne funkcije backenda.
- `backend/prisma/` – shema podatkovne baze in migracije.
- `backend/tests/` – testi backenda.
- `docs/` – dokumentacija projekta.
- `.github/workflows/` – konfiguracija cevovoda CI/CD.

## Dokumentacija

Pred implementacijo funkcionalnosti preberi relevantno dokumentacijo:

- `docs/02-funkcionalnosti-in-obseg.md` – funkcionalnosti in obseg projekta.
- `docs/03-podatkovni-model.md` – podatkovni model.
- `docs/04-arhitektura-in-tehnoloski-sklad.md` – arhitektura in tehnološki sklad.
- `docs/05-uporabniske-zgodbe.md` – uporabniške zgodbe.
- `docs/06-wireframes.md` – zasnova uporabniškega vmesnika.
- `docs/adr/` – arhitekturne odločitve.
- `docs/specs/` – specifikacije, načrti in naloge novih funkcionalnosti.

Upoštevaj obstoječe arhitekturne odločitve.

## Konvencije programiranja

- Uporabljaj TypeScript in upoštevaj obstoječe konvencije projekta.
- Za React komponente uporabljaj PascalCase.
- Za funkcije in spremenljivke uporabljaj camelCase.
- Ohrani slovensko domensko terminologijo in besedila uporabniškega vmesnika.
- Upoštevaj obstoječe oblikovanje in poimenovanje kode.
- Ponovno uporabi obstoječe komponente in pomožne funkcije.
- Izogibaj se nepotrebnim odvisnostim in spremembam nepovezane kode.
- Za nove funkcionalnosti in popravke napak dodaj teste.

## Postopek dela

1. Preberi relevantno dokumentacijo in specifikacijo funkcionalnosti. Pri novi uporabniški zgodbi preveri, da njena oznaka v `docs/05-uporabniske-zgodbe.md` in `docs/specs/` ni dodeljena drugi zgodbi.
2. Preglej obstoječo implementacijo in razpoložljive skille.
3. Upoštevaj potrjen tehnični načrt in seznam nalog.
4. Izvedi manjše, ciljno usmerjene spremembe.
5. Pred oddajo sprememb samostojno zaženi lint in teste frontenda ter backenda.
6. Preveri uspešnost gradnje frontenda in backenda.
7. Poročaj o rezultatih preverjanja in morebitnih nerešenih težavah.

Ne navajaj, da je bilo preverjanje uspešno, če ukazi niso bili dejansko izvedeni.

Pred ustvarjanjem sintetičnih podatkov za preverjanje v brskalniku potrdi, da aplikacija, API in podatkovna baza pripadajo lokalnemu testnemu okolju. Če tega ne moreš potrditi, zabeleži blokado in podatkov ne ustvarjaj.

## Varnost in omejitve

Brez izrecne potrditve uporabnika ne spreminjaj:

- Sheme podatkovne baze in migracij.
- Konfiguracije cevovoda CI/CD.
- Konfiguracij okolja in namestitve aplikacije.
- Mehanizmov avtentikacije in avtorizacije.
- Varnostnih nastavitev agenta.

Ne beri, razkrivaj ali spreminjaj občutljivih podatkov, datotek `.env` in zasebnih ključev.

Ne izvajaj nevarnih ukazov, kot so `rm -rf`, `git reset --hard` in `git push --force`.

Brez potrditve uporabnika ne potiskaj sprememb neposredno v vejo main, ne združuj pull requestov in ne izvajaj namestitve aplikacije v produkcijsko okolje.

Delaj v ločeni razvojni veji in ohrani delovanje obstoječega cevovoda CI/CD.

## Tehnične varnostne omejitve

- Varnostni profil je konfiguriran v `.codex/config.toml`.
- Dostop do okoljskih datotek in zasebnih ključev je omejen.
- Pravila za nevarne ukaze so definirana v `.codex/rules/default.rules`.
- Ne obidi nastavljenih varnostnih omejitev.
- Ne zahtevaj dodatnih dovoljenj brez utemeljenega razloga.

## Avtomatsko preverjanje kode

- Hook je konfiguriran v `.codex/hooks.json`.
- Skripta `.codex/hooks/lint.sh` preverja spremenjeno izvorno kodo.
- Odpravi napake, ki jih zazna avtomatski lint.
- Hook ne nadomešča končnega zagona vseh lintov in testov.
