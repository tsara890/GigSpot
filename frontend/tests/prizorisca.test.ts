import { describe, expect, it } from 'vitest'
import { filtrirajPrizorisca, razvrstiPrizorisca, type RazvrscanjePrizorisc } from '../src/lib/prizorisca'

const prizorisca = [
  { id: 1, ime: 'Črni oder', mesto: 'Trbovlje', naslov: 'Prva ulica 12', kontaktEmail: null },
  { id: 2, ime: 'Mali klub', mesto: 'Škofja Loka', naslov: 'Druga cesta 5', kontaktEmail: 'samo-kontakt@example.test' },
  { id: 3, ime: 'Modri oder', mesto: 'Kranj', naslov: 'Tretji trg 3', kontaktEmail: null },
]

describe('filtrirajPrizorisca', () => {
  it.each([
    ['rni od', 0],
    ['ŠKOFJA', 1],
    ['  ULICA 12  ', 0],
    ['ČRNI', 0],
  ])('poišče delno ujemanje za poizvedbo %j', (poizvedba, indeks) => {
    expect(filtrirajPrizorisca(prizorisca, poizvedba)).toEqual([prizorisca[indeks]])
  })

  it.each(['', '   '])('vrne vsa prizorišča za prazno poizvedbo %j', (poizvedba) => {
    expect(filtrirajPrizorisca(prizorisca, poizvedba)).toEqual(prizorisca)
  })

  it('ohrani vrstni red ujemajočih se prizorišč in po brisanju vrne celoten seznam', () => {
    expect(filtrirajPrizorisca(prizorisca, 'oder')).toEqual([prizorisca[0], prizorisca[2]])
    expect(filtrirajPrizorisca(prizorisca, '')).toEqual(prizorisca)
  })

  it.each(['neobstoječe', 'samo-kontakt', 'crni'])('vrne prazen seznam za poizvedbo %j', (poizvedba) => {
    expect(filtrirajPrizorisca(prizorisca, poizvedba)).toEqual([])
  })

  it('podpira prazen seznam prizorišč', () => {
    expect(filtrirajPrizorisca([], 'oder')).toEqual([])
  })
})

describe('razvrstiPrizorisca', () => {
  const zapisi = [
    { id: 7, ime: 'žar', mesto: 'Celje' },
    { id: 3, ime: 'Dom', mesto: 'Škofja Loka' },
    { id: 1, ime: 'center', mesto: 'Žalec' },
    { id: 6, ime: 'Zbor', mesto: 'Sežana' },
    { id: 2, ime: 'Čitalnica', mesto: 'Domžale' },
    { id: 5, ime: 'Šotor', mesto: 'Zagorje' },
    { id: 4, ime: 'soba', mesto: 'Črnomelj' },
  ]

  it.each<[RazvrscanjePrizorisc, number[]]>([
    ['ime-asc', [1, 2, 3, 4, 5, 6, 7]],
    ['ime-desc', [7, 6, 5, 4, 3, 2, 1]],
    ['mesto-asc', [7, 4, 2, 6, 3, 5, 1]],
    ['mesto-desc', [1, 5, 3, 6, 2, 4, 7]],
  ])('upošteva slovensko abecedo za %s', (nacin, pricakovaniIdji) => {
    expect(razvrstiPrizorisca(zapisi, nacin).map(({ id }) => id)).toEqual(pricakovaniIdji)
  })

  it('pri istem mestu razvrsti po imenu, nato po identifikatorju', () => {
    const istoMesto = [
      { id: 3, ime: 'Zbor', mesto: 'Celje' },
      { id: 2, ime: 'Center', mesto: 'celje' },
      { id: 1, ime: 'CENTER', mesto: 'Celje' },
    ]

    expect(razvrstiPrizorisca(istoMesto, 'mesto-desc').map(({ id }) => id)).toEqual([1, 2, 3])
    expect(razvrstiPrizorisca(istoMesto, 'ime-desc').map(({ id }) => id)).toEqual([3, 1, 2])
  })

  it('vrne kopijo in ohrani vhodni vrstni red', () => {
    expect(razvrstiPrizorisca(zapisi, 'ime-asc')).not.toBe(zapisi)
    expect(zapisi.map(({ id }) => id)).toEqual([7, 3, 1, 6, 2, 5, 4])
  })

  it('podpira prazen in enočlenski seznam', () => {
    expect(razvrstiPrizorisca([], 'ime-asc')).toEqual([])
    expect(razvrstiPrizorisca(zapisi.slice(0, 1), 'mesto-desc')).toEqual(zapisi.slice(0, 1))
  })

  it('uporabi isti način med iskanjem in po brisanju poizvedbe', () => {
    const zadetki = razvrstiPrizorisca(filtrirajPrizorisca(prizorisca, 'ODER'), 'ime-desc')
    const vsi = razvrstiPrizorisca(filtrirajPrizorisca(prizorisca, ''), 'ime-desc')

    expect(zadetki.map(({ id }) => id)).toEqual([3, 1])
    expect(vsi.map(({ id }) => id)).toEqual([3, 2, 1])
  })
})
