export type Prizorisce = {
  id: number;
  ime: string;
  mesto: string;
  naslov: string;
  kapaciteta: number | null;
  kontaktTelefon: string | null;
  kontaktEmail: string | null;
  lastnikId: number;
};

export type NovoPrizorisce = {
  ime: string;
  mesto: string;
  naslov: string;
  kapaciteta?: number;
  kontaktTelefon?: string;
  kontaktEmail?: string;
};

const API_URL = (
  process.env.GIGSPOT_API_URL || "http://localhost:3000/api"
).replace(/\/+$/, "");

let piskotek: string | undefined;

async function prijava(): Promise<void> {
  const email = process.env.GIGSPOT_AGENT_EMAIL;
  const geslo = process.env.GIGSPOT_AGENT_PASSWORD;

  if (!email || !geslo) {
    throw new Error("Manjkajo poverilnice MCP agenta.");
  }

  const odziv = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, geslo }),
    redirect: "error",
  });

  if (!odziv.ok) {
    throw new Error(`Prijava ni uspela (${odziv.status}).`);
  }

  const podatki = await odziv.json();

  if (podatki.uporabnik?.vloga !== "ORGANIZATOR") {
    throw new Error("Agent mora imeti vlogo organizatorja.");
  }

  const prejetiPiskotki = odziv.headers.getSetCookie();

  if (prejetiPiskotki.length === 0) {
    throw new Error("Avtentikacijski piškotek ni bil prejet.");
  }

  piskotek = prejetiPiskotki
    .map((vrednost) => vrednost.split(";")[0])
    .join("; ");
}

async function zahteva<T>(
  pot: string,
  metoda: "GET" | "POST" = "GET",
  podatki?: unknown
): Promise<T> {
  if (!piskotek) {
    await prijava();
  }

  const izvedi = () =>
    fetch(`${API_URL}${pot}`, {
      method: metoda,
      headers: {
        "Content-Type": "application/json",
        Cookie: piskotek!,
      },
      body: podatki === undefined
        ? undefined
        : JSON.stringify(podatki),
      redirect: "error",
    });

  let odziv = await izvedi();

  if (odziv.status === 401) {
    await prijava();
    odziv = await izvedi();
  }

  if (!odziv.ok) {
    throw new Error(`Napaka GigSpot API (${odziv.status}).`);
  }

  return (await odziv.json()) as T;
}

export async function pridobiPrizorisca(): Promise<Prizorisce[]> {
  const rezultat = await zahteva<{ prizorisca: Prizorisce[] }>(
    "/venues"
  );

  return rezultat.prizorisca;
}

export async function dodajPrizorisce(
  podatki: NovoPrizorisce
): Promise<Prizorisce> {
  const rezultat = await zahteva<{ prizorisce: Prizorisce }>(
    "/venues",
    "POST",
    podatki
  );

  return rezultat.prizorisce;
}