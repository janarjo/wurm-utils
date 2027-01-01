import { act, render, screen } from '@testing-library/react'
import { Map } from '../../../components/map/Map'
import { MAP_DATA, Server } from '../../../Domain'

vi.mock('@map/MapLoader', () => ({
  getMapImage: (imageName: string) => `/${imageName}.png`
}))

class FakeImage {
  static created: FakeImage[] = []
  src = ''
  onload?: () => Promise<void>
  onerror?: () => void
  decode = vi.fn(() => Promise.resolve())
  constructor() { FakeImage.created.push(this) }
}

const mapOf = (server: Server) => <Map maps={[]} position={undefined} server={server}
  onHover={vi.fn()} />
const pathOf = (server: Server) => `/${MAP_DATA[server].imageName}.png`
const shownImage = () => screen.getByRole('img')
const spinner = () => screen.queryByText('Loading...')

describe('Map image loading', () => {
  beforeEach(() => {
    FakeImage.created = []
    vi.stubGlobal('Image', FakeImage)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('should keep the old map with a spinner until the new one loads', async () => {
    const { rerender } = render(mapOf(Server.XANADU))
    expect(spinner()).toBeNull()

    rerender(mapOf(Server.CADENCE))
    expect(shownImage()).toHaveAttribute('src', pathOf(Server.XANADU))
    expect(spinner()).toBeInTheDocument()

    await act(async () => { await FakeImage.created[0].onload?.() })
    expect(shownImage()).toHaveAttribute('src', pathOf(Server.CADENCE))
    expect(spinner()).toBeNull()
    expect(FakeImage.created).toHaveLength(1)
  })

  it('should ignore a map that loads after another was selected', async () => {
    const { rerender } = render(mapOf(Server.XANADU))
    rerender(mapOf(Server.CADENCE))
    rerender(mapOf(Server.MELODY))

    await act(async () => { await FakeImage.created[1].onload?.() })
    await act(async () => { await FakeImage.created[0].onload?.() })
    expect(shownImage()).toHaveAttribute('src', pathOf(Server.MELODY))
  })

  it('should show the map when decoding fails', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { rerender } = render(mapOf(Server.XANADU))
    rerender(mapOf(Server.CADENCE))

    FakeImage.created[0].decode.mockRejectedValue(new Error('decode'))
    await act(async () => { await FakeImage.created[0].onload?.() })
    expect(shownImage()).toHaveAttribute('src', pathOf(Server.CADENCE))
  })

  it('should stop loading without retrying when the image fails', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const { rerender } = render(mapOf(Server.XANADU))
    rerender(mapOf(Server.CADENCE))

    act(() => FakeImage.created[0].onerror?.())
    expect(spinner()).toBeNull()
    expect(FakeImage.created).toHaveLength(1)
  })
})
