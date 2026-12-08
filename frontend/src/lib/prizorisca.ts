type IskalnaPoljaPrizorisca = {
  ime: string
  mesto: string
  naslov: string
}

export type RazvrscanjePrizorisc = 'ime-asc' | 'ime-desc' | 'mesto-asc' | 'mesto-desc'

const slovenskaPrimerjava = new Intl.Collator('sl', { sensitivity: 'accent' })

export function filtrirajPrizorisca<T extends IskalnaPoljaPrizorisca>(prizorisca: T[], iskalniNiz: string): T[] {
  const poizvedba = iskalniNiz.trim().toLowerCase()
  if (poizvedba === '') return prizorisca

  return prizorisca.filter(({ ime, mesto, naslov }) =>
    [ime, mesto, naslov].some((polje) => polje.toLowerCase().includes(poizvedba)),
  )
}

export function razvrstiPrizorisca<T extends Pick<IskalnaPoljaPrizorisca, 'ime' | 'mesto'> & { id: number }>(
  prizorisca: readonly T[],
  nacin: RazvrscanjePrizorisc,
): T[] {
  const poMestu = nacin === 'mesto-asc' || nacin === 'mesto-desc'
  const polje = poMestu ? 'mesto' : 'ime'
  const smer = nacin === 'ime-desc' || nacin === 'mesto-desc' ? -1 : 1

  return prizorisca.toSorted((a, b) =>
    smer * slovenskaPrimerjava.compare(a[polje], b[polje])
    || (poMestu ? slovenskaPrimerjava.compare(a.ime, b.ime) : 0)
    || a.id - b.id,
  )
}
