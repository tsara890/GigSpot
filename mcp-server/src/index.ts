import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { pridobiPrizorisca, dodajPrizorisce } from "./api.js";

const server = new McpServer({
  name: "gigspot-mcp",
  version: "1.0.0",
});

// Orodje 1: pridobivanje prizorišč
server.registerTool(
  "list_venues",
  {
    description: "Pridobi vsa prizorišča organizatorskega računa agenta.",
    inputSchema: {},
  },
  async () => {
    const prizorisca = await pridobiPrizorisca();

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(prizorisca, null, 2),
        },
      ],
    };
  }
);

// Orodje 2: iskanje prizorišč
server.registerTool(
  "search_venues",
  {
    description: "Poišče lastna prizorišča po imenu, mestu ali naslovu.",
    inputSchema: {
      query: z.string().trim().min(1).max(150)
        .describe("Iskalni niz"),
    },
  },
  async ({ query }) => {
    const prizorisca = await pridobiPrizorisca();
    const niz = query.toLowerCase();

    const rezultati = prizorisca.filter((p) =>
      [p.ime, p.mesto, p.naslov].some((v) =>
        v.toLowerCase().includes(niz)
      )
    );

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(rezultati, null, 2),
        },
      ],
    };
  }
);

// Orodje 3: dodajanje prizorišča
server.registerTool(
  "create_venue",
  {
    description: "Ustvari novo prizorišče v računu agenta.",
    inputSchema: {
      ime: z.string().trim().min(2).max(100)
        .describe("Ime prizorišča"),
      mesto: z.string().trim().min(2).max(60)
        .describe("Mesto"),
      naslov: z.string().trim().min(3).max(150)
        .describe("Naslov prizorišča"),
      kapaciteta: z.number().int().min(1).max(100000)
        .optional().describe("Največje število obiskovalcev"),
      kontaktTelefon: z.string().trim().max(30)
        .optional().describe("Kontaktna telefonska številka"),
      kontaktEmail: z.string().trim().email().max(120)
        .optional().describe("Kontaktni e-naslov"),
    },
  },
  async (podatki) => {
    const prizorisce = await dodajPrizorisce(podatki);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(prizorisce, null, 2),
        },
      ],
    };
  }
);

// Vir: opis podatkovnega modela
server.registerResource(
  "venues-schema",
  "gigspot://venues/schema",
  {
    description: "Opis podatkovnega modela prizorišč v GigSpotu.",
    mimeType: "text/plain",
  },
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: "text/plain",
        text: [
          "Podatkovni model: Prizorisce",
          "id: enolični celoštevilski identifikator",
          "ime: obvezno, 2–100 znakov",
          "mesto: obvezno, 2–60 znakov",
          "naslov: obvezno, 3–150 znakov",
          "kapaciteta: neobvezno, celo število od 1 do 100000",
          "kontaktTelefon: neobvezno, največ 30 znakov",
          "kontaktEmail: neobvezen veljaven e-naslov",
          "lastnikId: identifikator organizatorja",
          "ustvarjeno: čas nastanka zapisa",
          "posodobljeno: čas zadnje spremembe",
          "",
          "Organizator lahko dostopa samo do lastnih prizorišč.",
          "Lastništvo samodejno določi backend.",
        ].join("\n"),
      },
    ],
  })
);

// Zagon strežnika prek standardnega vhoda in izhoda
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((napaka) => {
  console.error("Napaka MCP strežnika:", napaka);
  process.exit(1);
});