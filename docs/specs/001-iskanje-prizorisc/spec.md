# US-16: Iskanje lastnih prizorišč

## Uporabniška zgodba

Kot organizator želim iskati po seznamu svojih prizorišč, da lahko hitro najdem želeno prizorišče.

## Funkcionalne zahteve

- Na strani Moja prizorišča se prikaže iskalno polje.
- Iskanje poteka po imenu, mestu in naslovu prizorišča.
- Rezultati se posodabljajo sproti med vnosom.

## Sprejemni kriteriji

1. Ob praznem iskalnem polju so prikazana vsa prizorišča.
2. Iskanje podpira delno ujemanje besedila.
3. Iskanje ne razlikuje med velikimi in malimi črkami.
4. Če ni zadetkov, se prikaže sporočilo »Ni prizorišč, ki ustrezajo iskanju.«
5. Po brisanju iskalnega niza se ponovno prikažejo vsa prizorišča.
6. Obstoječe dodajanje prizorišč še naprej deluje.

## Omejitve

- Iskanje se izvaja na frontendu nad že pridobljenimi podatki.
- Spremembe podatkovne baze in API-ja niso potrebne.
- Uporabniški vmesnik sledi obstoječemu oblikovanju.
- Funkcionalnost mora biti pokrita z avtomatiziranimi testi.