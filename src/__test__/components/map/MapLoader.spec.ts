import { readFileSync, readdirSync } from 'node:fs'
import { getMapImage } from '../../../components/map/MapLoader'
import { MAP_DATA, Server } from '../../../Domain'

const MAPS_DIR = 'src/assets/maps'

describe('Map assets', () => {
  it('should each belong to a server', () => {
    const expected = Object.values(MAP_DATA).map(({ imageName }) => `${imageName}.png`)
    expect(readdirSync(MAPS_DIR).sort()).toEqual(expected.sort())
  })

  it.each(Object.values(Server))('should have a correctly sized image for %s', (server) => {
    const { imageName, mapSize } = MAP_DATA[server]
    expect(imageName.toUpperCase()).toMatch(new RegExp(`^${server}-`))
    expect(getMapImage(imageName)).toContain(imageName)

    // A PNG stores its width and height at bytes 16 and 20
    const png = readFileSync(`${MAPS_DIR}/${imageName}.png`)
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual(mapSize)
  })
})
