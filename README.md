# GigSpot

Spletna platforma, ki lokalne bende poveže s prizorišči (klubi, bari, kulturni centri). Organizator razpiše termin, vodja benda se prijavi, po izboru zasedbe se koncert samodejno pojavi v javnem koledarju.

Projekt nastaja v okviru predmeta Razvoj informacijskih rešitev in storitev (FERI UM).

## Tehnologije

| Del | Sklad |
|-----|--------|
| Frontend | React, TypeScript, Vite, React Router, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Baza | PostgreSQL, Prisma ORM |
| Avtentikacija | JWT v httpOnly piškotku, bcrypt |
| Lokalni razvoj | Docker Compose, Git, GitHub |

## Dokumentacija

- [01 Zasnova rešitve](docs/01-zasnova-resitve.md)
- [02 Funkcionalnosti in obseg](docs/02-funkcionalnosti-in-obseg.md)
- [03 Podatkovni model](docs/03-podatkovni-model.md)
- [04 Arhitektura in tehnološki sklad](docs/04-arhitektura-in-tehnoloski-sklad.md)
- [05 Uporabniške zgodbe](docs/05-uporabniske-zgodbe.md)
- [06 Wireframes](docs/06-wireframes.md)
- [Arhitekturne odločitve (ADR)](docs/adr/)

## Struktura

```
frontend/    odjemalec (React)
backend/     REST API (Express, Prisma)
docs/        dokumentacija, wireframi in ADR
```

## Lokalni zagon

Potrebuješ [Node.js](https://nodejs.org/) (20 ali novejši) in [Docker Desktop](https://www.docker.com/products/docker-desktop/).

### 1. Nastavitve

V korenu projekta in v mapi `backend` skopiraj `.env.example` v `.env`:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

V `backend/.env` nastavi `JWT_SECRET` na dolg naključen niz, npr. izpis tega ukaza:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Geslo baze je v obeh `.env` datotekah privzeto `spremeni-me`. Če ga spremeniš, ga spremeni na obeh mestih (`POSTGRES_PASSWORD` in `DATABASE_URL`).

### 2. Baza

Docker Desktop mora biti zagnan.

```bash
docker compose up -d
```

### 3. Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

Backend teče na http://localhost:3000. Migracija ustvari tabele, seed pa doda žanre in testne uporabnike.

### 4. Frontend

V novem terminalu:

```bash
cd frontend
npm install
npm run dev
```

Aplikacija je na http://localhost:5173.

### Testni računi

Vsi imajo geslo `geslo123`.

| E-naslov | Vloga |
|----------|-------|
| glasbenik@gigspot.test | glasbenik |
| organizator@gigspot.test | organizator |
| obiskovalec@gigspot.test | obiskovalec |

## Razvoj
Delamo po GitHub Flow. Spremembe gredo na lastno vejo, v `main` pa samo prek pull requesta.

Veja `main` je zaščitena, force push in brisanje veje sta onemogočena.

## CI/CD

[![CI/CD](https://github.com/tsara890/GigSpot/actions/workflows/ci-cd.yml/badge.svg?branch=main)](https://github.com/tsara890/GigSpot/actions/workflows/ci-cd.yml)

### Nameščena aplikacija

- Frontend: [GigSpot](https://vermillion-sunflower-9100b8.netlify.app)
- Backend: [Railway API](https://gigspot-backend-production-9dd71a8c.up.railway.app/api/health)
- Podatkovna baza: PostgreSQL (Railway)

### Faze CI/CD cevovoda

- **Lint:** preverjanje kakovosti kode frontenda in backenda z Oxlint.
- **Build:** gradnja aplikacije, predpomnjenje odvisnosti in shranjevanje rezultatov gradnje kot artefaktov.
- **Test:** izvajanje 26 (19 za frontend in 7 za backend) avtomatiziranih testov z Vitest in shranjevanje poročil o pokritosti kode.
- **Deploy:** samodejna namestitev frontenda na Netlify in backenda na Railway z uporabo artefaktov iz faze build.

Cevovod se sproži ob vsakem pull requestu v vejo main in ob vsakem pushu na main. Namestitev se izvede samo ob pushu na main, če so vse predhodne faze uspešne. Veja main je zaščitena z obveznimi preverjanji lint, build in test.

## Agentno programiranje

### Izbrano orodje

Za agentno programiranje uporabljamo OpenAI Codex CLI.

Namestitev:

```bash
npm install -g @openai/codex
```

Prijava:

```bash
codex login
```

Zagon iz korenskega direktorija projekta:

```bash
codex
```

Pri razvoju funkcionalnosti US-16 je bil uporabljen model GPT-6.2-Sol z nastavitvijo reasoning effort Low.

### Datoteke za agenta

| Datoteka ali direktorij | Namen |
|---|---|
| `AGENTS.md` | Navodila, projektni kontekst, konvencije in ukazi za preverjanje kakovosti kode. |
| `.agents/skills/dodaj-komponento/SKILL.md` | Postopek dodajanja in spreminjanja komponent. |
| `.agents/skills/napisi-teste/SKILL.md` | Postopek pisanja avtomatiziranih testov. |
| `.codex/config.toml` | Varnostni profil in konfiguracija Playwright MCP. |
| `.codex/rules/default.rules` | Pravila za omejevanje nevarnih ukazov. |
| `.codex/hooks.json` | Konfiguracija avtomatskega preverjanja kode. |
| `.codex/hooks/lint.sh` | Skripta za lint spremenjenih datotek. |
| `docs/adr/` | Arhitekturne odločitve. |
| `docs/specs/` | Specifikacije, tehnični načrti in implementacijske naloge. |

### Varnost in povratne informacije

Agent uporablja omejeno izvajalno okolje (sandbox), ki omejuje dostop do občutljivih datotek. Pravila določajo prepovedane nevarne ukaze.

Hook PostToolUse po urejanju izvorne kode prek apply_patch samodejno zažene Oxlint za spremenjene datoteke.

Pred oddajo sprememb mora agent samostojno izvesti lint, teste in gradnjo projekta.

### MCP

Playwright MCP omogoča preverjanje uporabniškega vmesnika v brskalniku. Za uporabo mora biti nameščen Google Chrome.

Povezavo preverimo z ukazom `/mcp` znotraj Codexa.

Za preverjanje aplikacije morajo biti zagnani lokalna podatkovna baza, frontend in backend. Zaradi omejitev sandboxa je lahko potreben ročni zagon teh storitev.

### Razvojni postopek

Razvoj novih funkcionalnosti poteka po specifikacijskem toku:

1. Priprava specifikacije (spec.md).
2. Priprava in potrditev tehničnega načrta (plan.md).
3. Razdelitev implementacijskih nalog (tasks.md).
4. Implementacija z agentom in preverjanje kakovosti.
5. Ročni pregled sprememb in pull request.