# GigSpot MCP Server

## Namen

MCP strežnik omogoča kodirnemu agentu uporabo funkcionalnosti aplikacije GigSpot prek obstoječega REST API-ja.

Implementiran je v TypeScriptu z uradnim Model Context Protocol SDK-jem in knjižnico Zod za validacijo vhodnih podatkov. Komunikacija z agentom poteka prek stdio.

## Namestitev

Iz korenskega direktorija projekta izvedemo:

```bash
npm --prefix mcp-server ci
npm --prefix mcp-server run build
```

Za delovanje mora biti zagnan lokalni backend s podatkovno bazo.

## Avtentikacija

MCP strežnik uporablja namenski uporabniški račun z vlogo ORGANIZATOR.

Poverilnice se posredujejo prek okoljskih spremenljivk:

| Spremenljivka | Namen |
|---|---|
| GIGSPOT_API_URL | Osnovni naslov REST API-ja |
| GIGSPOT_AGENT_EMAIL | E-pošta namenskega računa |
| GIGSPOT_AGENT_PASSWORD | Geslo namenskega računa |

Primer nastavitve v lupini zsh:

```bash
export GIGSPOT_API_URL="http://localhost:3000/api"
export GIGSPOT_AGENT_EMAIL="mcp-agent@example.com"
read -s "GIGSPOT_AGENT_PASSWORD?Geslo MCP agenta: "
export GIGSPOT_AGENT_PASSWORD
echo
```

Strežnik se prijavi prek obstoječe končne točke za prijavo in avtentikacijski piškotek hrani v pomnilniku. Poverilnice niso zapisane v repozitoriju.

## Zagon

Samostojni zagon strežnika:

```bash
npm --prefix mcp-server start
```

Konfiguracija integracije s Codex CLI je v `.codex/config.toml`.

Po nastavitvi okoljskih spremenljivk zaženemo:

```bash
codex --no-daemon
```

Zagon brez background serverja zagotovi, da nova seja prevzame trenutno nastavljene okoljske spremenljivke.

Povezavo preverimo z ukazom `/mcp`, podrobnosti orodij in virov pa z `/mcp verbose`.

## Orodja

| Orodje | Argumenti | Namen |
|---|---|---|
| list_venues | Brez argumentov | Pridobivanje lastnih prizorišč |
| search_venues | query | Iskanje po imenu, mestu ali naslovu |
| create_venue | ime, mesto, naslov ter neobvezni kontaktni podatki in kapaciteta | Ustvarjanje novega prizorišča |

Vhodni podatki se validirajo s shemami Zod. Strežnik uporablja obstoječi REST API in ne dostopa neposredno do podatkovne baze.

## Viri

`gigspot://venues/schema`

Vir vsebuje opis podatkovnega modela prizorišč, obveznih in neobveznih atributov ter omejitev lastništva.

## Primer uporabe z agentom

Agentu podamo naslednjo nalogo:

»Preberi opis podatkovnega modela prizorišč, pridobi seznam prizorišč in ustvari testno prizorišče MCP Test Arena, če še ne obstaja. Nato ga poišči po imenu in potrdi uspešnost ustvarjanja.«

Pri izvedenem preizkusu je agent uspešno:

1. Prebral resource s podatkovnim modelom.
2. Z orodjem list_venues pridobil prazen seznam.
3. Z orodjem create_venue ustvaril prizorišče MCP Test Arena.
4. Z orodjem search_venues poiskal ustvarjeni zapis.

Preizkus je potekal v lokalnem okolju z namenskim organizatorskim računom.

## Varnost

- Poverilnice se posredujejo prek okoljskih spremenljivk.
- MCP uporablja obstoječo avtentikacijo in avtorizacijo backenda.
- Agent dostopa samo do prizorišč svojega organizatorskega računa.
- Diagnostični izpisi strežnika se zapisujejo na stderr, saj je stdout namenjen komunikaciji MCP.