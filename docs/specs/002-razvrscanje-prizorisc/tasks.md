# US-17: Implementacijske naloge za razvrščanje lastnih prizorišč

Naloge sledijo [specifikaciji US-17](spec.md) in [potrjenemu tehničnemu načrtu](plan.md).

## Implementacija

- [x] Uporabi skill `dodaj-komponento` pri postavitvi razvrščanja ob obstoječe iskanje in ponovni uporabi gradnikov.
- [x] V `frontend/src/lib/prizorisca.ts` dodaj tip za štiri načine razvrščanja in čisto generično funkcijo, ki ohrani tip zapisov ter vrne razvrščeno kopijo seznama.
- [x] Uporabi `Intl.Collator('sl', { sensitivity: 'accent' })` in upoštevaj izbrano smer za primarno polje. Pri enakih mestih uporabi ime naraščajoče, pri preostalih izenačenjih pa identifikator naraščajoče.
- [x] V `frontend/src/pages/Prizorisca.tsx` dodaj nadzorovan nativni spustni seznam **Razvrsti po** z gradnikoma `Field` in `inputClass`. Po uspešnem nalaganju ga prikaži ob iskanju zunaj obrazca za dodajanje. Dodaj možnosti **Ime (A–Ž)**, **Ime (Ž–A)**, **Mesto (A–Ž)** in **Mesto (Ž–A)**. Prva možnost naj bo privzeta, na ozkem zaslonu pa naj se polji zložita navpično.
- [x] Hrani način razvrščanja ločeno od iskalnega niza. Na celotnem seznamu najprej uporabi obstoječi filter US-16, nato lokalno razvrsti zadetke. Ohrani izbrani način po brisanju poizvedbe in obstoječi prikaz napak, praznega seznama ter iskanja brez zadetkov.
- [x] Po uspešnem dodajanju vstavi vrnjeni zapis v celoten seznam in uporabi isti izračun prikaza kot ob nalaganju. Ohrani poizvedbo in način razvrščanja. Ohranita se obstoječi poti GET in POST.

## Avtomatizirani testi

- [x] Uporabi skill `napisi-teste` ter v `frontend/tests/prizorisca.test.ts` ohrani obstoječe teste US-16 in dodaj primere za US-17.
- [x] Preveri vse štiri načine na sintetičnih zapisih z različnim vrstnim redom imen in mest. Pri obeh poljih preveri zaporedji C, Č, D ter S, Š, Z, Ž in ujemanje vrstnega reda ne glede na velikost črk.
- [x] Preveri izenačenja po mestu in imenu, uporabo identifikatorja, prazen in enočlenski seznam ter nespremenjenost izvornega seznama.
- [x] Preveri kombinacijo filtra US-16 in razvrščanja. Razvrsti zadetke, nato izprazni poizvedbo in z istim načinom razvrsti celoten seznam.

## Preverjanje s Playwright MCP

- [x] Na `http://localhost:5173` potrdi, da frontend, API in baza pripadajo lokalnemu testnemu okolju. Nato pripravi sintetičnega organizatorja in prizorišča z različnim vrstnim redom po imenu in mestu, šumniki in ponovljenim mestom.
- [x] Odpri **Moja prizorišča** prek navigacije. Preveri dostopno oznako, privzeto izbiro in celoten vrstni red kartic takoj po vsaki od štirih izbir.
- [x] Preveri iskanje po imenu, mestu in naslovu. Spremeni način razvrščanja med aktivnim iskanjem ter preveri obseg in vrstni red zadetkov ter ohranitev vnosa. Preveri sporočilo brez zadetkov in vrnitev vseh kartic v izbrani razvrstitvi po brisanju vnosa. Preveri odsotnost dodatnih zahtev `GET /api/venues` zaradi iskanja ali razvrščanja.
- [x] Pri razvrščanju po mestu padajoče in aktivnem iskanju dodaj zapis, ki sodi med obstoječa zadetka. Preveri položaj, zaprtje obrazca in ohranitev obeh nastavitev. Dodaj še zapis zunaj trenutnih zadetkov in preveri njegovo mesto po brisanju poizvedbe.
- [x] Preveri prvotni prikaz praznega seznama. Na ozkem zaslonu preveri vidni oznaki, zaporedje fokusa, uporabo obeh kontrol s tipkovnico in postavitev brez vodoravnega zamika.

## Končno preverjanje

Izvedi ukaze iz korenskega direktorija projekta.

- [x] Zaženi `npm --prefix frontend run lint`.
- [x] Zaženi `npm --prefix backend run lint`.
- [x] Zaženi `npm --prefix frontend test`.
- [x] Zaženi `npm --prefix backend test`.
- [x] Zaženi `npm --prefix frontend run build`. Standardni ukaz se je zaradi dovoljenj ustavil pri čiščenju `frontend/dist/assets`. Gradnja je uspela z argumentom `-- --outDir /private/tmp/gigspot-us17-dist-20261208`.
- [x] Zaženi `npm --prefix backend run build`.
- [x] Zabeleži rezultate ukazov in scenarijev Playwright MCP ter morebitne blokade.

### Rezultati preverjanja

- Lint frontenda je uspel brez opozoril. Lint backenda je uspel s sedmimi obstoječimi opozorili v nespremenjenih datotekah.
- Vitest je potrdil vseh 27 testov frontenda, vključno z osmimi novimi testi in obstoječimi testi US-16, ter vseh 7 testov backenda. Gradnja backenda je uspela. Standardna gradnja frontenda je dvakrat vrnila `EPERM` pri čiščenju `frontend/dist/assets`. Gradnja v začasno izhodno mapo je uspela.
- Pred ustvarjanjem podatkov je lokalni API vrnil HTTP 200 na `/api/health`. Potrjena je bila povezava lokalnega backenda s PostgreSQL na `127.0.0.1:5432`.
- Playwright MCP je potrdil privzeto izbiro, vse štiri načine razvrščanja, kombinacijo z iskanjem US-16 in ohranitev izbire po brisanju vnosa. Iskanje in razvrščanje nista sprožila dodatnih zahtev `GET /api/venues`.
- Pri obeh dodajanjih med aktivnim iskanjem je API vrnil HTTP 201, obrazec se je zaprl in obe nastavitvi sta se ohranili. Preverjeni so bili tudi prazen seznam, sporočilo brez zadetkov, vidni oznaki, zaporedje fokusa in uporaba obeh kontrol s tipkovnico pri širini 390 px.
- V lokalni testni bazi sta ostala dva sintetična organizatorja in dvanajst sintetičnih prizorišč iz obeh izvedb scenarija.

## Izvedene izboljšave navodil za opis pull requesta

- [x] V `AGENTS.md` dodano preverjanje enoličnosti oznak v projektnem seznamu in specifikacijah, da različne zgodbe ne dobijo iste oznake.
- [x] V `AGENTS.md` dodana potrditev lokalnega testnega okolja pred ustvarjanjem sintetičnih podatkov, da preverjanje piše samo v predvideno okolje.
- [x] V skill `dodaj-komponento` dodano preverjanje vidnih oznak, dostopnih imen, tipkovnice in ozkega zaslona, da se uporabnost novih kontrol preveri v brskalniku.
- [x] V skill `napisi-teste` dodana uporaba Playwright MCP za tokove z več kontrolami, da se preverijo medsebojni vplivi, ohranitev vrednosti in dejanski prikaz.
