# US-17: Razvrščanje lastnih prizorišč

## Uporabniška zgodba

Kot organizator želim razvrščati svoja prizorišča po imenu ali mestu, da imam boljši pregled nad seznamom prizorišč.

## Funkcionalne zahteve

- Na strani Moja prizorišča se prikaže spustni seznam za izbiro načina razvrščanja.
- Uporabnik lahko izbira med štirimi možnostmi:
  - Ime (A–Ž).
  - Ime (Ž–A).
  - Mesto (A–Ž).
  - Mesto (Ž–A).
- Razvrščanje se izvede takoj po spremembi izbire.
- Razvrščanje deluje skupaj z obstoječo funkcionalnostjo iskanja US-16.

## Sprejemni kriteriji

1. Privzeto so prizorišča razvrščena po imenu naraščajoče.
2. Vsi štirje načini razvrščanja delujejo pravilno.
3. Razvrščanje upošteva slovensko abecedo.
4. Razvrščanje deluje tudi pri aktivnem iskanju.
5. Brisanje iskalnega niza ohrani izbrani način razvrščanja.
6. Novo dodano prizorišče se pravilno umesti v seznam.
7. Obstoječe funkcionalnosti ostanejo nespremenjene.

## Omejitve

- Razvrščanje se izvaja lokalno na frontendu.
- Spremembe podatkovne baze in API-ja niso potrebne.
- Uporabniški vmesnik sledi obstoječemu oblikovanju.
- Funkcionalnost mora biti pokrita z avtomatiziranimi testi.