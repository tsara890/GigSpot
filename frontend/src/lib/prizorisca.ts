type IskalnaPoljaPrizorisca = {
  ime: string
  mesto: string
  naslov: string
}

export function filtrirajPrizorisca<T extends IskalnaPoljaPrizorisca>(prizorisca: T[], iskalniNiz: string): T[] {
  const poizvedba = iskalniNiz.trim().toLowerCase()
  if (poizvedba === '') return prizorisca

  return prizorisca.filter(({ ime, mesto, naslov }) =>
    [ime, mesto, naslov].some((polje) => polje.toLowerCase().includes(poizvedba)),
  )
}
