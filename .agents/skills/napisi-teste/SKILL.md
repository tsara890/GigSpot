---
name: napisi-teste
description: Uporabi pri pisanju, dopolnjevanju ali popravljanju avtomatiziranih testov frontenda in backenda v projektu GigSpot.
---

# Pisanje testov

## Postopek

1. Preberi AGENTS.md.
2. Preglej obstoječe teste in konfiguracijo Vitest.
3. Določi pričakovano obnašanje funkcionalnosti.
4. Pripravi teste za običajne, robne in neveljavne primere.
5. Uporabi obstoječe testne konvencije.
6. Po potrebi uporabi nadomestke zunanjih odvisnosti.
7. Zaženi teste in lint.
8. Odpravi ugotovljene napake.

## Preverjanje

- `npm --prefix frontend test`
- `npm --prefix backend test`
- `npm --prefix frontend run lint`
- `npm --prefix backend run lint`

## Omejitve

- Ne uporabljaj produkcijske podatkovne baze.
- Ne uporabljaj resničnih uporabniških podatkov.
- Ne odstranjuj obstoječih testov zaradi neuspešnega izvajanja.
- Ne prilagajaj pričakovanih rezultatov samo zato, da testi uspejo.
- Poročaj o dejanskih rezultatih testiranja.