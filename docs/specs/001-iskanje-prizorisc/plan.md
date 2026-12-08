# US-16: Tehnični načrt za iskanje lastnih prizorišč

Potrjeni načrt temelji na [specifikaciji US-16](spec.md).

## Obstoječe stanje

- Organizator odpre stran **Moja prizorišča** na poti `/prizorisca`. Dostop je omejen na vlogo `ORGANIZATOR` v `App.tsx` in na strežniku.
- Stran `Prizorisca.tsx` ob odprtju prek obstoječega odjemalca pridobi seznam z `GET /api/venues`. Strežnik vrne prizorišča prijavljenega organizatorja, razvrščena po imenu. Zapis že vsebuje besedilna polja `ime`, `mesto` in `naslov`.
- Stran prikaže vse kartice ali ob uspešno naloženem praznem seznamu izpiše »Nimaš še dodanih prizorišč.«, ko obrazec ni odprt. Napako pri nalaganju prikaže prek komponente `Opozorilo`.
- Z gumbom **Novo prizorišče** organizator odpre obrazec. Po uspešnem `POST /api/venues` stran doda vrnjeno prizorišče v lokalni seznam, ga razvrsti po imenu ter zapre in ponastavi obrazec.
- Frontend že uporablja Vitest za enotne teste funkcij v `frontend/src/lib/`. Trenutna testna zbirka frontenda vsebuje teste pomožnih funkcij za termine.

Prikaz in lokalno filtriranje sledita [ADR 0001](../../adr/0001-locen-frontend-in-backend.md) in [ADR 0004](../../adr/0004-typescript.md). [Podatkovni model](../../03-podatkovni-model.md#prizorišče-prizorisca) že vsebuje vsa potrebna polja. Rešitev je omejena na stran in pomožno funkcijo frontenda ter uporablja obstoječi API in prijavo.

## Predlagana tehnična rešitev

1. Med obrazec za dodajanje in seznam na strani `Prizorisca.tsx` umestiti nadzorovano polje `type="search"` z vidno oznako **Išči po imenu, mestu ali naslovu**. Uporabiti obstoječa `Field` in `inputClass`. Polje prikazati po uspešnem nalaganju seznama, tudi če je ta prazen. Polje je zunaj obrazca za dodajanje.
2. V stanju komponente hraniti iskalni niz, prikazani seznam pa izračunati iz celotnega seznama in trenutnega niza ob vsakem izrisu. Iskanje se posodobi ob vsakem vnosu in ne sproži omrežnih zahtev.
3. V pomožni funkciji obrezati začetne in končne presledke poizvedbe ter primerjati besedilo z malimi črkami. Prizorišče vključiti, če se celoten niz delno ujema s katerim koli od polj `ime`, `mesto` ali `naslov`. Prazen niz ali niz samo s presledki prikaže vsa prizorišča v prejetem vrstnem redu. Šumnike primerjati z upoštevanjem njihovega zapisa, pri čemer se velike in male črke ujemajo.
4. Prikaz izpeljati iz stanja nalaganja, poizvedbe in rezultata. Med čakanjem na seznam ali po neuspelem nalaganju se sporočilo o zadetkih ne izriše. Pri prazni poizvedbi in praznem seznamu velja sedanji prikaz, vključno s skrivanjem sporočila ob odprtem obrazcu. Pri neprazni poizvedbi brez zadetkov prikazati »Ni prizorišč, ki ustrezajo iskanju.« v komponenti `Empty` in uporabiti območje `aria-live="polite"` za obvestilo bralnikom zaslona.
5. Ob uspešnem dodajanju ohraniti vneseno poizvedbo. Novo prizorišče se doda v celoten seznam in je takoj vidno, če se ujema s poizvedbo. V nasprotnem primeru se prikaže, ko organizator niz izbriše ali prilagodi.

## Predvidene spremembe datotek

| Datoteka | Sprememba |
| --- | --- |
| `frontend/src/pages/Prizorisca.tsx` | Iskalno polje, stanje poizvedbe in prikaz filtriranih kartic oziroma praznega stanja. |
| `frontend/src/lib/prizorisca.ts` | Nova čista funkcija za filtriranje zapisov z besedilnimi polji `ime`, `mesto` in `naslov`. Funkcija ohrani tip zapisov in vrstni red vhodnega seznama. |
| `frontend/tests/prizorisca.test.ts` | Novi enotni testi filtriranja v Vitestu po zgledu `frontend/tests/termini.test.ts`. |

## Načrt testiranja

- **Vitest** pokrije prazno poizvedbo, niz samo s presledki, zunanje presledke, delno ujemanje po vsakem od treh polj, različne velikosti črk s šumniki, iskanje brez zadetkov in prazen vhodni seznam. Preveri tudi ohranitev vrstnega reda, izključitev ujemanj samo v kontaktnem podatku ter vrnitev vseh zapisov po prehodu z neprazne na prazno poizvedbo.
- **Playwright MCP** preveri celoten uporabniški tok na lokalni aplikaciji na `http://localhost:5173`, z lokalnim backendom in testno bazo po navodilih iz [README](../../../README.md). Uporabiti testnega organizatorja in sintetična prizorišča, pri katerih poizvedbe ločeno zadenejo ime, mesto in naslov.
  1. Odpreti **Prizorišča** prek navigacije, preveriti dostopno ime polja in prikaz vseh kartic ob praznem vnosu.
  2. Tipkati v iskalno polje brez potrditve z Enter, preveriti sprotne spremembe prikaza in ujemanje ne glede na velikost črk. V omrežnih zahtevah preveriti, da vnos ne sproži dodatnega `GET /api/venues`.
  3. Vnesti niz brez zadetkov, preveriti točno besedilo sporočila in nato izbrisati niz. Ponovno morajo biti vidne vse kartice. Pri organizatorju brez prizorišč preveriti tudi prvotno sporočilo ob praznem vnosu.
  4. Med aktivnim iskanjem dodati ujemajoče in neujemajoče se prizorišče. Preveriti uspešno oddajo, zaprtje obrazca, ohranitev poizvedbe, takojšnjo vidnost ujemajočega se zapisa ter vidnost obeh po brisanju niza.
  5. Na ozkem zaslonu preveriti razpored polja in kartic ter s tipkovnico doseči in uporabiti iskalno polje.
- Po implementaciji iz korena projekta izvesti vseh šest preverjanj in zabeležiti rezultate.

```sh
npm --prefix frontend run lint
npm --prefix backend run lint
npm --prefix frontend test
npm --prefix backend test
npm --prefix frontend run build
npm --prefix backend run build
```

## Predvidena uporaba skillov

- `dodaj-komponento` pri spremembi strani, ponovni uporabi gradnikov `Field` in `Empty` ter uskladitvi slovenskih oznak in oblikovanja.
- `napisi-teste` pri pripravi primerov za Vitest, izbiri sintetičnih podatkov in poročanju o rezultatih.
- Playwright MCP po implementaciji za preverjanje v brskalniku po zgornjih scenarijih. Ponovljivi enotni testi ostanejo v obstoječi zbirki Vitest.
