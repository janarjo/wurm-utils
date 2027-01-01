export enum Server {
  XANADU = 'XANADU',
  CELEBRATION = 'CELEBRATION',
  DELIVERANCE = 'DELIVERANCE',
  EXODUS = 'EXODUS',
  INDEPENDENCE = 'INDEPENDENCE',
  PRISTINE = 'PRISTINE',
  RELEASE = 'RELEASE',
  CADENCE = 'CADENCE',
  MELODY = 'MELODY',
  HARMONY = 'HARMONY',
  CHAOS = 'CHAOS',
  DEFIANCE = 'DEFIANCE',
  ELEVATION = 'ELEVATION',
  AFFLICTION = 'AFFLICTION',
  DESERTION = 'DESERTION',
  SERENITY = 'SERENITY',
}

const MAP_SITE = 'https://womaps.yaga.info'

// Servers that the map site has no page for
const SERVERS_WITHOUT_MAP_PAGE: readonly Server[] = [
  Server.CHAOS,
  Server.DEFIANCE,
  Server.ELEVATION,
  Server.AFFLICTION,
  Server.DESERTION,
  Server.SERENITY,
]

export function getMapUrl(server: Server, [x, y]: Point): string | undefined {
  if (SERVERS_WITHOUT_MAP_PAGE.includes(server)) return undefined
  return `${MAP_SITE}/?${server.toLowerCase()}#${x},${y}`
}

export const MAP_DATA = {
  [Server.CELEBRATION]: {
    imageName: 'Celebration-terrain-20260224',
    mapSize: [2048, 2048],
  },
  [Server.DELIVERANCE]: {
    imageName: 'Deliverance-terrain-20260224',
    mapSize: [2048, 2048],
  },
  [Server.EXODUS]: {
    imageName: 'Exodus-terrain-20260224',
    mapSize: [2048, 2048],
  },
  [Server.INDEPENDENCE]: {
    imageName: 'Independence-terrain-20260224',
    mapSize: [4096, 4096],
  },
  [Server.PRISTINE]: {
    imageName: 'Pristine-terrain-20260224',
    mapSize: [2048, 2048],
  },
  [Server.RELEASE]: {
    imageName: 'Release-terrain-20260224',
    mapSize: [2048, 2048],
  },
  [Server.XANADU]: {
    imageName: 'Xanadu-terrain-20260224',
    mapSize: [8192, 8192],
  },
  [Server.CADENCE]: {
    imageName: 'Cadence-terrain-20260224',
    mapSize: [4096, 4096],
  },
  [Server.MELODY]: {
    imageName: 'Melody-terrain-20260224',
    mapSize: [2048, 2048],
  },
  [Server.HARMONY]: {
    imageName: 'Harmony-terrain-20260224',
    mapSize: [4096, 4096],
  },
  [Server.CHAOS]: {
    imageName: 'Chaos-terrain-20260224',
    mapSize: [4096, 4096],
  },
  [Server.DEFIANCE]: {
    imageName: 'Defiance-terrain-20260224',
    mapSize: [4096, 4096],
  },
  [Server.ELEVATION]: {
    imageName: 'Elevation-terrain-20260224',
    mapSize: [2048, 2048],
  },
  [Server.AFFLICTION]: {
    imageName: 'Affliction-terrain-20260224',
    mapSize: [2048, 2048],
  },
  [Server.DESERTION]: {
    imageName: 'Desertion-terrain-20260224',
    mapSize: [2048, 2048],
  },
  [Server.SERENITY]: {
    imageName: 'Serenity-terrain-20260224',
    mapSize: [2048, 2048],
  },
}

export type Point = readonly [number, number]
export type Line = readonly [Point, Point]

export enum ItemCode {
  STONE_SHARD = 'STONE_SHARD',
  STONE_BRICK = 'STONE_BRICK',
  MARBLE_BRICK = 'MARBLE_BRICK',
  SLATE_BRICK = 'SLATE_BRICK',
  SANDSTONE_BRICK = 'SANDSTONE_BRICK',
  ROUNDED_STONE = 'ROUNDED_STONE',
  POTTERY_BRICK = 'POTTERY_BRICK',
  MORTAR = 'MORTAR',
  PILE_OF_SAND = 'PILE_OF_SAND',
  BLIND_CATSEYE = 'BLIND_CATSEYE',
  CATSEYE = 'CATSEYE',
  LARGE_NAILS = 'LARGE_NAILS',
  SMALL_NAILS = 'SMALL_NAILS',
  WOODEN_BEAM = 'WOODEN_BEAM',
  SHAFT = 'SHAFT',
  PLANK = 'PLANK',
  IRON_RIBBON = 'IRON_RIBBON',
  CLAY = 'CLAY',
}

export interface Ingredient {
  code: ItemCode
  weight: number
}

export interface Recipe {
  ingredients: Ingredient[]
  result: Item
}

export interface Item {
  code: ItemCode
  weight: number
}

export const recipes: { [key in ItemCode]?: Recipe } = {
  [ItemCode.STONE_BRICK]: {
    ingredients: [{ code: ItemCode.STONE_SHARD, weight: 15 }],
    result: { code: ItemCode.STONE_BRICK, weight: 15 }
  },
  [ItemCode.BLIND_CATSEYE]: {
    ingredients: [{ code: ItemCode.STONE_SHARD, weight: 0.55 }],
    result: { code: ItemCode.BLIND_CATSEYE, weight: 0.50 }
  },
}
