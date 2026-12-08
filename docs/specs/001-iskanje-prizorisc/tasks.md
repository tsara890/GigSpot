# US-16: Implementacijske naloge za iskanje lastnih prizorišč

Naloge sledijo [specifikaciji US-16](spec.md) in [potrjenemu tehničnemu načrtu](plan.md).

## Implementacija

- [x] Uporabi skill `dodaj-komponento` pri spremembi strani **Moja prizorišča** in ponovno uporabi obstoječe gradnike ter sloge.
- [x] V `frontend/src/lib/prizorisca.ts` dodaj čisto funkcijo za delno ujemanje po imenu, mestu ali naslovu. Obreži zunanje presledke poizvedbe, primerjaj brez razlikovanja velikosti črk in ohrani šumnike, vrstni red ter tip zapisov. Ob prazni poizvedbi vrni celoten seznam.
- [x] V `frontend/src/pages/Prizorisca.tsx` dodaj nadzorovano polje `type="search"` z vidno oznako **Išči po imenu, mestu ali naslovu**. Uporabi `Field` in `inputClass`. Polje umesti zunaj obrazca za dodajanje in ga prikaži po uspešnem nalaganju, tudi pri praznem seznamu.
- [x] Ob vsakem vnosu izračunaj prikazane kartice iz trenutne poizvedbe in celotnega že naloženega seznama. Iskanje izvedi lokalno.
- [x] Ob neprazni poizvedbi brez zadetkov prikaži »Ni prizorišč, ki ustrezajo iskanju.« z gradnikom `Empty` in območjem `aria-live="polite"`. Ohrani obstoječi prikaz praznega seznama pri prazni poizvedbi ter obravnavo nalaganja in napak.
- [x] Po uspešnem dodajanju ohrani poizvedbo in vključi novo prizorišče v celotni seznam. Ujemajoči se zapis naj se takoj prikaže med rezultati, neujemajoči se zapis pa naj bo viden po brisanju ali ustrezni spremembi poizvedbe.

## Avtomatizirani testi

- [x] Uporabi skill `napisi-teste` in po zgledu obstoječih testov Vitest dodaj `frontend/tests/prizorisca.test.ts` s sintetičnimi podatki.
- [x] Preveri delno ujemanje ločeno po imenu, mestu in naslovu, različne velikosti črk s šumniki, zunanje presledke in izključitev ujemanja samo v kontaktnem podatku.
- [x] Preveri prazno poizvedbo, niz samo s presledki, prazen vhodni seznam in primer brez zadetkov. Preveri vrstni red rezultatov ter vrnitev vseh zapisov po brisanju poizvedbe.

## Preverjanje s Playwright MCP

- [x] Uporabi zagnano lokalno aplikacijo po navodilih iz [README](../../../README.md) ter pripravi testnega organizatorja in sintetična prizorišča za ločeno ujemanje po vseh treh poljih.
- [x] Odpri **Prizorišča** prek navigacije. Preveri dostopno ime polja in prikaz vseh kartic pri prazni poizvedbi. Tipkaj brez pritiska na Enter ter preveri sprotno filtriranje po vseh treh poljih, ujemanje ne glede na velikost črk in odsotnost dodatnih zahtev `GET /api/venues`.
- [x] Preveri točno sporočilo ob iskanju brez zadetkov in vrnitev vseh kartic po brisanju niza. Pri organizatorju brez prizorišč preveri prvotno sporočilo ob prazni poizvedbi.
- [x] Med aktivnim iskanjem dodaj ujemajoče in neujemajoče se prizorišče. Preveri uspešno oddajo, zaprtje obrazca, ohranitev poizvedbe, takojšnjo vidnost ujemajočega se zapisa ter vidnost obeh po brisanju niza.
- [x] Na ozkem zaslonu preveri razpored polja in kartic ter dostop do iskanja in njegov vnos s tipkovnico.

## Končno preverjanje

Izvedi ukaze iz korenskega direktorija projekta.

- [x] Zaženi `npm --prefix frontend run lint`.
- [x] Zaženi `npm --prefix backend run lint`.
- [x] Zaženi `npm --prefix frontend test`.
- [x] Zaženi `npm --prefix backend test`.
- [x] Zaženi `npm --prefix frontend run build`. Privzeti izhod v `dist` je omejilo dovoljenje. Gradnja z argumentom `-- --outDir /private/tmp/gigspot-us16-dist-20261208` je uspela.
- [x] Zaženi `npm --prefix backend run build`.
- [x] Odpravi ugotovljene napake, ponovi prizadeta preverjanja in zabeleži dejanske rezultate ukazov ter scenarijev Playwright MCP.

### Rezultati preverjanja

- Lint frontenda je uspel brez opozoril. Lint backenda je uspel s sedmimi obstoječimi opozorili v `auth.ts`, `bendi.ts` in `termini.ts`.
- Vitest je potrdil vseh 19 testov frontenda (11 novih) in vseh 7 testov backenda. Gradnja backenda je uspela.
- Pred ustvarjanjem podatkov je lokalni API prek `http://localhost:5173/api/health` vrnil 200. Preverjena je bila povezava lokalnega backenda s PostgreSQL na `127.0.0.1:5432`.
- Vsi scenariji Playwright MCP so uspeli na lokalnem frontendu in backendu z enim sintetičnim organizatorjem in petimi sintetičnimi prizorišči. Preverjeni so bili prazni seznam, dostopna oznaka iskanja, sprotno filtriranje po vseh treh poljih brez dodatnih zahtev `GET /api/venues`, sporočilo brez zadetkov in ponovni prikaz vseh kartic po brisanju vnosa.
- Oba preizkusa dodajanja med aktivnim iskanjem sta vrnila HTTP 201. Obrazec se je zaprl, poizvedba se je ohranila in prikaz se je pravilno osvežil. Pri širini 390 px so bile kartice v enem stolpcu, polje pa dostopno s tipko Tab in uporabno s tipkovnico.
