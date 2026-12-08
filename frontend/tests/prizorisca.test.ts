import { describe, expect, it } from 'vitest'
import { filtrirajPrizorisca } from '../src/lib/prizorisca'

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
