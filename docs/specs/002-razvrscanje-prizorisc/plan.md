# US-17: Tehnični načrt za razvrščanje lastnih prizorišč

Načrt temelji na [specifikaciji US-17](spec.md) in čaka na potrditev. V pregledanih datotekah repozitorija se oznaka **US-17** pred pripravo načrta pojavi samo v tej specifikaciji. [Projektni seznam uporabniških zgodb](../../05-uporabniske-zgodbe.md) se konča pri US-15, oznako US-16 pa uporablja [specifikacija iskanja](../001-iskanje-prizorisc/spec.md). Oznaka US-17 je zato prosta za to funkcionalnost.

## Obstoječa implementacija

- Stran **Moja prizorišča** na poti `/prizorisca` ob odprtju prek `GET /api/venues` pridobi prizorišča prijavljenega organizatorja. Backend seznam razvrsti po imenu, ne določa pa slovenskega vrstnega reda za prikaz.
- `Prizorisca.tsx` shrani celoten seznam in iskalni niz ločeno. Prikazane kartice izračuna s funkcijo `filtrirajPrizorisca`, ki ohrani vhodni vrstni red in po pravilih US-16 išče delna ujemanja po imenu, mestu in naslovu.
- Po uspešnem dodajanju stran trenutno doda vrnjeni zapis in celoten seznam razvrsti po imenu z `localeCompare` brez izrecno določenega jezika. Zato začetni prikaz in prikaz po dodajanju uporabljata različna vira vrstnega reda.
- `Field` in `inputClass` že podpirata označen nativni vnos v slogu strani. Skupni `Select` je nenadzorovan in ima prazno začetno možnost, zato za štiri nadzorovane izbire z dejansko privzeto vrednostjo uporabiti nativni `select` z obstoječima `Field` in `inputClass`.

Rešitev sledi razdelitvi odgovornosti iz [ADR 0001](../../adr/0001-locen-frontend-in-backend.md) in uporabi TypeScripta iz [ADR 0004](../../adr/0004-typescript.md). Podatka za razvrščanje sta že del [podatkovnega modela](../../03-podatkovni-model.md#prizorišče-prizorisca) in obstoječega odziva API-ja.

## Predlagana tehnična rešitev

1. Ob iskalno polje umestiti nadzorovan spustni seznam z vidno oznako **Razvrsti po** in štirimi možnostmi **Ime (A–Ž)**, **Ime (Ž–A)**, **Mesto (A–Ž)** in **Mesto (Ž–A)**. Prikazati ga skupaj z iskanjem po uspešnem nalaganju, zunaj obrazca za dodajanje. Na ozkem zaslonu naj se polji zložita navpično.
2. V komponenti hraniti tipizirano izbiro ločeno od iskalnega niza. Začetna vrednost ob odprtju strani je **Ime (A–Ž)**. Ob vsakem izrisu najprej uporabiti obstoječi filter US-16 nad celotnim seznamom, nato razvrstiti rezultat. Sprememba izbire se odrazi takoj, brisanje poizvedbe pa ponovno prikaže celoten seznam v izbranem vrstnem redu. Obe operaciji sta lokalni.
3. V `frontend/src/lib/prizorisca.ts` dodati čisto generično funkcijo za razvrščanje, ki sprejme seznam zapisov z identifikatorjem, imenom in mestom ter vrne razvrščeno kopijo istega tipa. Uporabiti en `Intl.Collator('sl', { sensitivity: 'accent' })`, da velikost črk ne vpliva na vrstni red, črke Č, Š in Ž pa sledijo pravilom slovenske abecede. Smer naj velja za primarno polje. Pri enakih mestih predlagam ime naraščajoče, pri preostalih izenačenjih pa identifikator naraščajoče, da je vrstni red ponovljiv tudi pri enakih imenih.
4. Iz uspešnega shranjevanja odstraniti namensko razvrščanje po imenu. Vrnjeni zapis dodati celotnemu seznamu, prikaz pa izračunati z isto kombinacijo filtra in razvrščanja kot ob nalaganju. Poizvedba in izbira ostaneta aktivni. Ujemajoči se zapis se takoj umesti na svoj položaj, neujemajoči se pa je viden po brisanju ali spremembi poizvedbe.
5. Ohraniti obstoječa sporočila za napake, prazen seznam in iskanje brez zadetkov ter obstoječi obrazec. Strežnik še naprej izbira zapise po lastniku ter uporablja obstoječa GET in POST.

## Predvidene spremembe datotek

| Datoteka | Sprememba |
| --- | --- |
| `frontend/src/pages/Prizorisca.tsx` | Nadzorovana izbira, postavitev ob iskanju, izračun razvrščenih kartic in poenostavitev posodobitve seznama po dodajanju. |
| `frontend/src/lib/prizorisca.ts` | Tip načina razvrščanja in čista funkcija za slovenski vrstni red. |
| `frontend/tests/prizorisca.test.ts` | Razširitev obstoječih enotnih testov s primeri razvrščanja in kombinacije z iskanjem. |

## Načrt avtomatiziranega testiranja

- **Vitest** naj preveri vse štiri načine z vhodnim seznamom, kjer se vrstni red imen razlikuje od vrstnega reda mest. Za obe polji uporabiti pričakovani vrstni red primerov C, Č, D ter S, Š, Z, Ž. Pokriti še velike in male črke, enaka mesta, enaka imena, prazne in enočlenske sezname ter nespremenjenost izvornega seznama.
- **Regresija US-16** naj ohrani obstoječe teste filtra. Dodati primer, ki najprej filtrira seznam, razvrsti podmnožico in nato z istim načinom razvrsti celoten seznam ob prazni poizvedbi.
- **Playwright MCP** po implementaciji uporabiti na `http://localhost:5173` z lokalnim backendom, lokalno testno bazo, testnim organizatorjem in sintetičnimi podatki po [README](../../../README.md). Podatki naj omogočijo ločevanje razvrščanja po imenu in mestu ter preverjanje šumnikov in ponovljenega mesta. Lokalno testno okolje preveriti pred ustvarjanjem podatkov.
  1. Na novo odpreti stran prek navigacije in preveriti dostopno oznako, privzeto izbiro ter vrstni red kartic. Izbrati vsak način in primerjati celoten vrstni red kartic takoj po spremembi.
  2. Iskati po imenu, mestu in naslovu. Med aktivno poizvedbo spremeniti razvrščanje ter preveriti ohranitev vnosa, obseg zadetkov in njihov vrstni red. Preveriti sporočilo brez zadetkov, nato izbrisati poizvedbo in preveriti celoten seznam v isti izbrani razvrstitvi. V omrežnih zahtevah preveriti odsotnost dodatnega `GET /api/venues` zaradi iskanja ali razvrščanja.
  3. Pri razvrščanju po mestu padajoče in aktivnem iskanju dodati ujemajoči se zapis, ki sodi med obstoječa zadetka. Preveriti položaj, zaprtje obrazca in ohranitev obeh nastavitev. Dodati še zapis zunaj trenutnih zadetkov in preveriti njegovo mesto po brisanju niza.
  4. Preveriti prazen seznam ter postavitev in uporabo obeh kontrol s tipkovnico na ozkem zaslonu.
- Po implementaciji iz korena projekta izvesti `npm --prefix frontend run lint`, `npm --prefix backend run lint`, `npm --prefix frontend test`, `npm --prefix backend test`, `npm --prefix frontend run build` in `npm --prefix backend run build` ter zabeležiti dejanske rezultate.

## Skilli in predlogi za izboljšave navodil

- **`dodaj-komponento`** uporabiti pri izbiri gradnikov, postavitvi obstoječega iskanja in nove kontrole, tipiziranju izbire ter preverjanju dostopnosti. Skill bi lahko dodal kratek korak za preverjanje vidne oznake, tipkovnice in ozkega zaslona pri novih kontrolah.
- **`napisi-teste`** uporabiti pri pripravi primerov v Vitestu in ohranitvi regresijskih testov US-16. Skill bi lahko opisal, kdaj poleg enotnih testov uporabiti Playwright MCP za interakcijo več kontrol in kako zabeležiti rezultate.
- **`AGENTS.md`** že določa uporabo specifikacij in končne ukaze. Predlagam dopolnitev postopka z eno vrstico o preverjanju enoličnosti oznake zgodbe v osrednjem seznamu in v `docs/specs/`. Pri preverjanju v brskalniku bi bilo smiselno dodati napotilo za potrditev lokalnega testnega okolja pred ustvarjanjem sintetičnih podatkov.
