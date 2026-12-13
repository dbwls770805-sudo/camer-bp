
import { useEffect, useState } from 'react'
import type { MenuId } from '../App'

type Brand = {
  name: string
  korean: string
  search: string
  website: string
  models: string[]
}

type Camera = {
  id: number
  title: string
  image: string
  description: string
  type: string
  url: string
}

type CameraDetail = {
  title: string
  image: string
  description: string
  url: string
  specs: { label: string; value: string }[]
}

const brands: Brand[] = [
  {
    name: 'Canon',
    korean: '캐논',
    search: 'Canon',
    website: 'https://kr.canon/',
    models: [
      'Canon EOS R1',
      'Canon EOS R3',
      'Canon EOS R5',
      'Canon EOS R5 Mark II',
      'Canon EOS R6',
      'Canon EOS R6 Mark II',
      'Canon EOS R7',
      'Canon EOS R8',
      'Canon EOS R10',
      'Canon EOS R50',
      'Canon EOS R100',
      'Canon EOS R',
      'Canon EOS RP',
      'Canon EOS M50',
      'Canon EOS M6 Mark II',
      'Canon EOS 5D Mark IV',
      'Canon EOS 6D Mark II',
      'Canon EOS 90D',
      'Canon EOS 80D',
      'Canon EOS 70D',
      'Canon EOS 850D',
      'Canon EOS 800D',
      'Canon EOS 250D',
      'Canon EOS 200D',
      'Canon EOS-1D X Mark III',
      'Canon PowerShot G7 X Mark III',
      'Canon PowerShot G5 X Mark II',
      'Canon PowerShot SX70 HS',
      'Canon PowerShot G1 X Mark III',
    ],
  },
  {
    name: 'SONY',
    korean: '소니',
    search: 'Sony',
    website: 'https://www.sony.co.kr/',
    models: [
      'Sony α1',
      'Sony α9',
      'Sony α9 II',
      'Sony α9 III',
      'Sony α7',
      'Sony α7 II',
      'Sony α7 III',
      'Sony α7 IV',
      'Sony α7R III',
      'Sony α7R IV',
      'Sony α7R V',
      'Sony α7S II',
      'Sony α7S III',
      'Sony α7C',
      'Sony α7C II',
      'Sony α7CR',
      'Sony α6000',
      'Sony α6100',
      'Sony α6300',
      'Sony α6400',
      'Sony α6500',
      'Sony α6600',
      'Sony α6700',
      'Sony ZV-E10',
      'Sony ZV-E1',
      'Sony ZV-1',
      'Sony Cyber-shot DSC-RX100',
      'Sony Cyber-shot DSC-RX10',
      'Sony Cyber-shot DSC-RX1',
      'Sony α99 II',
    ],
  },
  {
    name: 'Nikon',
    korean: '니콘',
    search: 'Nikon',
    website: 'https://www.nikon-image.co.kr/',
    models: [
      'Nikon Z9',
      'Nikon Z8',
      'Nikon Z7',
      'Nikon Z7II',
      'Nikon Z6',
      'Nikon Z6II',
      'Nikon Z6III',
      'Nikon Z5',
      'Nikon Z50',
      'Nikon Z50II',
      'Nikon Z30',
      'Nikon Z fc',
      'Nikon Z f',
      'Nikon D6',
      'Nikon D5',
      'Nikon D850',
      'Nikon D810',
      'Nikon D780',
      'Nikon D750',
      'Nikon D500',
      'Nikon D7500',
      'Nikon D7200',
      'Nikon D5600',
      'Nikon D3500',
      'Nikon Coolpix P1000',
      'Nikon Coolpix P950',
      'Nikon Coolpix A',
    ],
  },
  {
    name: 'FUJIFILM',
    korean: '후지필름',
    search: 'Fujifilm',
    website: 'https://fujifilm-korea.co.kr/',
    models: [
      'Fujifilm X-T1',
      'Fujifilm X-T2',
      'Fujifilm X-T3',
      'Fujifilm X-T4',
      'Fujifilm X-T5',
      'Fujifilm X-T20',
      'Fujifilm X-T30',
      'Fujifilm X-T50',
      'Fujifilm X-H1',
      'Fujifilm X-H2',
      'Fujifilm X-H2S',
      'Fujifilm X-S10',
      'Fujifilm X-S20',
      'Fujifilm X-E3',
      'Fujifilm X-E4',
      'Fujifilm X-Pro2',
      'Fujifilm X-Pro3',
      'Fujifilm X100',
      'Fujifilm X100F',
      'Fujifilm X100V',
      'Fujifilm X100VI',
      'Fujifilm GFX 50S',
      'Fujifilm GFX 50R',
      'Fujifilm GFX 100',
      'Fujifilm GFX100S',
      'Fujifilm GFX100 II',
    ],
  },
  {
    name: 'LUMIX',
    korean: '파나소닉',
    search: 'Panasonic Lumix',
    website: 'https://www.panasonic.com/',
    models: [
      'Panasonic Lumix DC-S1',
      'Panasonic Lumix DC-S1R',
      'Panasonic Lumix DC-S1H',
      'Panasonic Lumix DC-S5',
      'Panasonic Lumix DC-S5II',
      'Panasonic Lumix DC-G9',
      'Panasonic Lumix DC-G9 II',
      'Panasonic Lumix DC-GH5',
      'Panasonic Lumix DC-GH6',
      'Panasonic Lumix DC-GH7',
      'Panasonic Lumix DMC-G7',
      'Panasonic Lumix DMC-GX85',
      'Panasonic Lumix DC-GX9',
      'Panasonic Lumix DMC-LX100',
      'Panasonic Lumix DMC-FZ1000',
    ],
  },
  {
    name: 'LEICA',
    korean: '라이카',
    search: 'Leica',
    website: 'https://leica-camera.com/',
    models: [
      'Leica M8',
      'Leica M9',
      'Leica M10',
      'Leica M11',
      'Leica Q',
      'Leica Q2',
      'Leica Q3',
      'Leica SL',
      'Leica SL2',
      'Leica SL3',
      'Leica CL (digital)',
      'Leica TL2',
      'Leica D-Lux',
      'Leica X1',
      'Leica X2',
    ],
  },
  {
    name: 'OM SYSTEM',
    korean: 'OM 시스템 · 올림푸스',
    search: 'Olympus OM System',
    website: 'https://explore.omsystem.com/',
    models: [
      'OM System OM-1',
      'OM System OM-1 Mark II',
      'OM System OM-5',
      'Olympus OM-D E-M1',
      'Olympus OM-D E-M1 Mark II',
      'Olympus OM-D E-M1 Mark III',
      'Olympus OM-D E-M1X',
      'Olympus OM-D E-M5',
      'Olympus OM-D E-M5 Mark II',
      'Olympus OM-D E-M5 Mark III',
      'Olympus OM-D E-M10',
      'Olympus OM-D E-M10 Mark IV',
      'Olympus PEN E-P7',
      'Olympus PEN-F (digital camera)',
      'Olympus Tough TG-6',
    ],
  },
  {
    name: 'PENTAX',
    korean: '펜탁스',
    search: 'Pentax',
    website: 'https://www.ricoh-imaging.co.jp/english/',
    models: [
      'Pentax K-1',
      'Pentax K-1 II',
      'Pentax K-3',
      'Pentax K-3 II',
      'Pentax K-3 III',
      'Pentax K-70',
      'Pentax K-50',
      'Pentax K-30',
      'Pentax KP',
      'Pentax K-5',
      'Pentax K-7',
      'Pentax 645D',
      'Pentax 645Z',
      'Pentax Q',
      'Pentax Q7',
    ],
  },
  {
    name: 'Hasselblad',
    korean: '핫셀블라드',
    search: 'Hasselblad',
    website: 'https://www.hasselblad.com/',
    models: [
      'Hasselblad X1D',
      'Hasselblad X1D II 50C',
      'Hasselblad X2D 100C',
      'Hasselblad H6D',
      'Hasselblad 907X',
    ],
  },
  {
    name: 'SIGMA',
    korean: '시그마',
    search: 'Sigma',
    website: 'https://www.sigma-global.com/',
    models: [
      'Sigma fp',
      'Sigma fp L',
      'Sigma SD1',
      'Sigma SD14',
      'Sigma SD15',
      'Sigma sd Quattro',
      'Sigma DP1',
      'Sigma DP2',
      'Sigma DP3 Merrill',
    ],
  },
  {
    name: 'RICOH',
    korean: '리코',
    search: 'Ricoh',
    website: 'https://www.ricoh-imaging.co.jp/english/',
    models: [
      'Ricoh GR Digital',
      'Ricoh GR (digital camera)',
      'Ricoh GR II',
      'Ricoh GR III',
      'Ricoh GR IIIx',
      'Ricoh GXR',
      'Ricoh GX200',
      'Ricoh Theta',
    ],
  },
  {
    name: 'Kodak',
    korean: '코닥',
    search: 'Kodak',
    website: 'https://www.kodak.com/',
    models: [
      'Kodak DCS 100',
      'Kodak DCS 420',
      'Kodak DCS 460',
      'Kodak DCS 520',
      'Kodak DCS 760',
      'Kodak DCS Pro 14n',
      'Kodak DCS Pro SLR/n',
      'Kodak EasyShare Z990',
      'Kodak EasyShare P880',
      'Kodak EasyShare Z1012 IS',
    ],
  },
  {
    name: 'Samsung',
    korean: '삼성',
    search: 'Samsung',
    website: 'https://www.samsung.com/sec/',
    models: [
      'Samsung NX1',
      'Samsung NX10',
      'Samsung NX11',
      'Samsung NX20',
      'Samsung NX100',
      'Samsung NX200',
      'Samsung NX300',
      'Samsung NX500',
      'Samsung NX mini',
      'Samsung Galaxy Camera',
      'Samsung EX2F',
    ],
  },
  {
    name: 'Casio',
    korean: '카시오',
    search: 'Casio Exilim',
    website: 'https://www.casio.com/',
    models: [
      'Casio Exilim EX-F1',
      'Casio Exilim EX-FH20',
      'Casio Exilim EX-Z1000',
      'Casio Exilim EX-Z1200',
      'Casio Exilim EX-ZR100',
      'Casio Exilim EX-TR100',
    ],
  },
]

const categories = [
  '전체',
  '미러리스',
  'DSLR',
  '콤팩트',
  '중형',
  '디지털 레인지파인더',
  '기타 디지털',
]

const WIKI_API =
  'https://en.wikipedia.org/w/api.php'

const DATA_API =
  'https://www.wikidata.org/w/api.php'

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/α/g, 'a')
    .replace(/[^a-z0-9가-힣]/g, '')
}

async function apiRequest(
  endpoint: string,
  params: Record<string, string>,
  signal?: AbortSignal
) {
  const query = new URLSearchParams({
    ...params,
    format: 'json',
    origin: '*',
  })

  const response = await fetch(
    `${endpoint}?${query}`,
    { signal }
  )

  if (!response.ok) {
    throw new Error('API 연결에 실패했습니다.')
  }

  const data = await response.json()

  if (data.error) {
    throw new Error(
      data.error.info || 'API 오류'
    )
  }

  return data
}

function cameraType(
  title: string,
  description: string
) {
  const text =
    `${title} ${description}`.toLowerCase()

  if (
    /medium.format|gfx|645d|645z|hasselblad x[12]d/.test(text)
  ) {
    return '중형'
  }

  if (
    /rangefinder|leica m(8|9|10|11)/.test(text)
  ) {
    return '디지털 레인지파인더'
  }

  if (
    /dslr|digital single.lens reflex/.test(text)
  ) {
    return 'DSLR'
  }

  if (
    /mirrorless|eos r\d|eos rp|nikon z|om-d|fujifilm x-[ths]|sony α7|sony α9|sony α6\d{3}/.test(text)
  ) {
    return '미러리스'
  }

  if (
    /compact|point.and.shoot|powershot|coolpix|cyber-shot|exilim|fujifilm x100|ricoh gr|leica q\d?/.test(text)
  ) {
    return '콤팩트'
  }

  return '기타 디지털'
}

function isDigitalCamera(
  title: string,
  description: string
) {
  const text =
    `${title} ${description}`.toLowerCase()

  const digital =
    /digital|mirrorless|dslr|megapixel|cmos|ccd/.test(text)

  const film =
    /film camera|35 mm film|35mm film|instant film/.test(text)

  if (film && !digital) return false

  if (
    /list of|comparison of|lens mount|camera lens|image sensor|smartphone|mobile phone/.test(
      title.toLowerCase()
    )
  ) {
    return false
  }

  return digital
}

function pageToCamera(page: any): Camera {
  return {
    id: page.pageid,
    title: page.title,
    image: page.thumbnail?.source || '',
    description: page.extract || '',
    type: cameraType(
      page.title,
      page.extract || ''
    ),
    url:
      page.fullurl ||
      `https://en.wikipedia.org/wiki/${encodeURIComponent(
        page.title.replace(/ /g, '_')
      )}`,
  }
}

// 브랜드별 기본 모델을 Wikipedia API에서 조회
async function fetchBrandCameras(
  brand: Brand,
  signal?: AbortSignal
): Promise<Camera[]> {
  const batches: string[][] = []

  for (
    let index = 0;
    index < brand.models.length;
    index += 20
  ) {
    batches.push(
      brand.models.slice(index, index + 20)
    )
  }

  const results = await Promise.all(
    batches.map(async titles => {
      const data = await apiRequest(
        WIKI_API,
        {
          action: 'query',
          titles: titles.join('|'),
          redirects: '1',
          prop: 'pageimages|extracts|info',
          pithumbsize: '650',
          pilimit: 'max',
          exintro: '1',
          explaintext: '1',
          exsentences: '3',
          exlimit: 'max',
          inprop: 'url',
          formatversion: '2',
        },
        signal
      )

      return (
        data.query?.pages || []
      ).filter(
        (page: any) =>
          !page.missing &&
          page.pageid &&
          isDigitalCamera(
            page.title,
            page.extract || ''
          )
      ).map(pageToCamera)
    })
  )

  const merged = new Map<number, Camera>()

  results.flat().forEach(camera => {
    merged.set(camera.id, camera)
  })

  return Array.from(merged.values())
}

// 기본 목록에 없는 모델도 API로 추가 검색
async function searchCameraAPI(
  brand: Brand,
  keyword: string,
  signal?: AbortSignal
): Promise<Camera[]> {
  const searchBrand =
    brand.name === 'OM SYSTEM'
      ? 'Olympus OR "OM System"'
      : brand.search

  const cleanKeyword =
    keyword.replace(/["{}[\]]/g, ' ').trim()

  const query =
    `(${searchBrand}) ${cleanKeyword} ` +
    '(camera OR DSLR OR mirrorless)'

  const data = await apiRequest(
    WIKI_API,
    {
      action: 'query',
      generator: 'search',
      gsrsearch: query,
      gsrnamespace: '0',
      gsrlimit: '40',
      prop: 'pageimages|extracts|info',
      pithumbsize: '650',
      pilimit: 'max',
      exintro: '1',
      explaintext: '1',
      exsentences: '3',
      exlimit: 'max',
      inprop: 'url',
      formatversion: '2',
    },
    signal
  )

  const brandNames =
    brand.name === 'OM SYSTEM'
      ? ['olympus', 'omsystem']
      : brand.name === 'LUMIX'
      ? ['panasonic', 'lumix']
      : [normalize(brand.search.split(' ')[0])]

  return (data.query?.pages || [])
    .filter((page: any) => {
      const title = normalize(page.title)

      return (
        brandNames.some(name =>
          title.includes(name)
        ) &&
        isDigitalCamera(
          page.title,
          page.extract || ''
        )
      )
    })
    .map(pageToCamera)
}

// 한국어 Wikipedia 문서가 존재하면 사용
async function getKoreanDescription(
  pageId: number,
  signal?: AbortSignal
) {
  const data = await apiRequest(
    WIKI_API,
    {
      action: 'query',
      pageids: String(pageId),
      prop: 'langlinks',
      lllang: 'ko',
      lllimit: '1',
      formatversion: '2',
    },
    signal
  )

  const koreanTitle =
    data.query?.pages?.[0]?.langlinks?.[0]?.title

  if (!koreanTitle) return null

  const korean = await apiRequest(
    'https://ko.wikipedia.org/w/api.php',
    {
      action: 'query',
      titles: koreanTitle,
      prop: 'extracts|info',
      exintro: '1',
      explaintext: '1',
      inprop: 'url',
      redirects: '1',
      formatversion: '2',
    },
    signal
  )

  return korean.query?.pages?.[0] || null
}

// Wikidata 항목 이름 조회
async function getEntityLabels(
  ids: string[],
  signal?: AbortSignal
) {
  const labels: Record<string, string> = {}

  for (
    let index = 0;
    index < ids.length;
    index += 40
  ) {
    const batch = ids.slice(index, index + 40)

    const data = await apiRequest(
      DATA_API,
      {
        action: 'wbgetentities',
        ids: batch.join('|'),
        props: 'labels',
        languages: 'ko|en',
      },
      signal
    )

    Object.entries(
      data.entities || {}
    ).forEach(([id, entity]: [string, any]) => {
      labels[id] =
        entity.labels?.ko?.value ||
        entity.labels?.en?.value ||
        ''
    })
  }

  return labels
}

// 카메라 상세 정보 API
async function fetchCameraDetail(
  camera: Camera,
  signal?: AbortSignal
): Promise<CameraDetail> {
  const data = await apiRequest(
    WIKI_API,
    {
      action: 'query',
      pageids: String(camera.id),
      prop: 'extracts|pageimages|pageprops|info',
      explaintext: '1',
      exintro: '1',
      pithumbsize: '1000',
      inprop: 'url',
      formatversion: '2',
    },
    signal
  )

  const page = data.query?.pages?.[0]

  const detail: CameraDetail = {
    title: camera.title,
    image:
      page?.thumbnail?.source ||
      camera.image,
    description:
      page?.extract ||
      camera.description,
    url: page?.fullurl || camera.url,
    specs: [
      {
        label: '카메라 종류',
        value: camera.type,
      },
    ],
  }

  try {
    const korean = await getKoreanDescription(
      camera.id,
      signal
    )

    if (korean?.extract) {
      detail.description = korean.extract
      detail.url = korean.fullurl || detail.url
    }
  } catch {
    // 한국어 문서가 없으면 영문 정보 유지
  }

  const entityId =
    page?.pageprops?.wikibase_item

  if (!entityId) return detail

  try {
    const wikidata = await apiRequest(
      DATA_API,
      {
        action: 'wbgetentities',
        ids: entityId,
        props: 'claims|labels|descriptions',
        languages: 'ko|en',
      },
      signal
    )

    const entity =
      wikidata.entities?.[entityId]

    const claims = entity?.claims || {}

    const entityIds = new Set<string>()

    Object.values(claims).forEach(
      (statements: any) => {
        if (!Array.isArray(statements)) return

        statements.forEach(statement => {
          const value =
            statement.mainsnak?.datavalue?.value

          if (value?.id) {
            entityIds.add(value.id)
          }

          if (
            typeof value?.unit === 'string' &&
            value.unit.includes('/entity/')
          ) {
            entityIds.add(
              value.unit.split('/').pop()
            )
          }
        })
      }
    )

    const labels = await getEntityLabels(
      Array.from(entityIds),
      signal
    )

    function readValues(property: string) {
      const statements =
        claims[property] || []

      return statements
        .filter(
          (statement: any) =>
            statement.rank !== 'deprecated'
        )
        .map((statement: any) => {
          const value =
            statement.mainsnak?.datavalue?.value

          if (value === undefined) return ''

          if (typeof value === 'string') {
            return value
          }

          if (value.id) {
            return labels[value.id] || ''
          }

          if (value.time) {
            const date = value.time
              .replace(/^\+/, '')
              .split('T')[0]

            if (value.precision <= 9) {
              return date.slice(0, 4) + '년'
            }

            if (value.precision === 10) {
              return date.slice(0, 7)
            }

            return date
          }

          if (value.amount) {
            const amount = Number(value.amount)

            const unitId =
              value.unit?.split('/').pop()

            return `${amount}${
              labels[unitId]
                ? ' ' + labels[unitId]
                : ''
            }`
          }

          return ''
        })
        .filter(Boolean)
        .join(' / ')
    }

    const properties = [
      ['제조사', 'P176'],
      ['제품 유형', 'P31'],
      ['제품 시리즈', 'P179'],
      ['출시일', 'P577'],
      ['발표일', 'P619'],
      ['센서 종류', 'P4001'],
      ['렌즈 마운트', 'P4000'],
      ['화소 수', 'P4872'],
      ['무게', 'P2067'],
      ['너비', 'P2049'],
      ['높이', 'P2048'],
      ['깊이', 'P4511'],
      ['제조 국가', 'P495'],
    ]

    properties.forEach(([label, property]) => {
      const value = readValues(property)

      if (value) {
        detail.specs.push({
          label,
          value,
        })
      }
    })

    // Wikidata 이미지 보완
    if (!detail.image) {
      const filename =
        claims.P18?.[0]?.mainsnak?.datavalue?.value

      if (typeof filename === 'string') {
        detail.image =
          'https://commons.wikimedia.org/wiki/Special:FilePath/' +
          encodeURIComponent(filename) +
          '?width=900'
      }
    }
  } catch {
    // Wikidata 정보가 없어도 Wikipedia 정보 표시
  }

  return detail
}

function CameraImage({
  src,
  name,
}: {
  src: string
  name: string
}) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (!src || failed) {
    return (
      <div className="pc-no-image">
        <span>▣</span>
        <small>등록된 제품 사진 없음</small>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

function CameraPage(
  _props: {
    onMove: (menu: MenuId) => void
  }
) {
  const [brand, setBrand] =
    useState<Brand | null>(null)

  const [cameras, setCameras] =
    useState<Camera[]>([])

  const [selected, setSelected] =
    useState<Camera | null>(null)

  const [detail, setDetail] =
    useState<CameraDetail | null>(null)

  const [query, setQuery] = useState('')
  const [brandQuery, setBrandQuery] = useState('')
  const [category, setCategory] = useState('전체')
  const [visibleCount, setVisibleCount] = useState(24)

  const [loading, setLoading] = useState(false)
  const [searching, setSearching] = useState(false)
  const [detailLoading, setDetailLoading] =
    useState(false)

  const [error, setError] = useState('')
  const [detailError, setDetailError] = useState('')
  const [notice, setNotice] = useState('')
  const [refresh, setRefresh] = useState(0)

  function scrollTop() {
    requestAnimationFrame(() => {
      document.querySelector('.pc-page')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    })
  }

  function selectBrand(item: Brand) {
    setBrand(item)
    setSelected(null)
    setDetail(null)
    setCameras([])
    setQuery('')
    setCategory('전체')
    setVisibleCount(24)
    setError('')
    setNotice('')
    scrollTop()
  }

  function goBack() {
    if (selected) {
      setSelected(null)
      setDetail(null)
    } else {
      setBrand(null)
      setCameras([])
      setQuery('')
      setCategory('전체')
    }

    setError('')
    setNotice('')
    scrollTop()
  }

  // 브랜드 선택 시 API에서 모델 목록 조회
  useEffect(() => {
    if (!brand) return

    const controller = new AbortController()

    setLoading(true)
    setError('')
    setNotice('')

    async function load() {
      try {
        const results =
          await Promise.allSettled([
            fetchBrandCameras(
              brand!,
              controller.signal
            ),
            searchCameraAPI(
              brand!,
              'digital camera',
              controller.signal
            ),
          ])

        if (controller.signal.aborted) return

        const merged =
          new Map<number, Camera>()

        results.forEach(result => {
          if (result.status === 'fulfilled') {
            result.value.forEach(camera => {
              merged.set(camera.id, camera)
            })
          }
        })

        const list =
          Array.from(merged.values())

        if (!list.length) {
          setError(
            '카메라 정보를 불러오지 못했습니다. 다시 시도해 주세요.'
          )
        }

        setCameras(list)

        if (
          results.some(
            result => result.status === 'rejected'
          ) &&
          list.length
        ) {
          setNotice(
            '일부 API 정보를 불러오지 못했습니다. 확인된 모델만 표시합니다.'
          )
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('카메라 API 연결 실패')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void load()

    return () => controller.abort()
  }, [brand, refresh])

  // 모델명 입력 시 자동 API 검색
  useEffect(() => {
    if (!brand || query.trim().length < 2) {
      setSearching(false)
      return
    }

    const controller = new AbortController()

    const timer = window.setTimeout(
      async () => {
        setSearching(true)
        setNotice('')

        try {
          const result =
            await searchCameraAPI(
              brand,
              query,
              controller.signal
            )

          if (controller.signal.aborted) return

          setCameras(old => {
            const merged =
              new Map<number, Camera>()

            ;[...old, ...result].forEach(
              camera => {
                merged.set(camera.id, camera)
              }
            )

            return Array.from(merged.values())
          })
        } catch {
          if (!controller.signal.aborted) {
            setNotice(
              '추가 API 검색에 실패했습니다. 기존 목록에서 검색합니다.'
            )
          }
        } finally {
          if (!controller.signal.aborted) {
            setSearching(false)
          }
        }
      },
      650
    )

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [brand, query])

  // 제품 선택 시 상세 정보 조회
  useEffect(() => {
    if (!selected) return

    const controller = new AbortController()

    setDetail(null)
    setDetailError('')
    setDetailLoading(true)

    fetchCameraDetail(
      selected,
      controller.signal
    )
      .then(result => {
        if (!controller.signal.aborted) {
          setDetail(result)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setDetailError(
            '추가 상세 정보를 불러오지 못했습니다.'
          )
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setDetailLoading(false)
        }
      })

    return () => controller.abort()
  }, [selected])

  const filteredBrands = brands.filter(item =>
    normalize(
      item.name + item.korean + item.search
    ).includes(normalize(brandQuery))
  )

  const filteredCameras = cameras.filter(camera => {
    const matchesQuery =
      normalize(camera.title).includes(
        normalize(query)
      )

    const matchesCategory =
      category === '전체' ||
      camera.type === category

    return matchesQuery && matchesCategory
  })

  const currentDetail =
    detail ||
    (selected
      ? {
          title: selected.title,
          image: selected.image,
          description: selected.description,
          url: selected.url,
          specs: [
            {
              label: '카메라 종류',
              value: selected.type,
            },
          ],
        }
      : null)

  return (
    <section className="pc-page">
      <style>{`
        .pc-page {
          width:100%;
          min-width:0;
          padding:10px 0 40px;
          color:#f4eee1;
          line-height:1.6;
        }

        .pc-page * {
          box-sizing:border-box;
        }

        .pc-page h2,
        .pc-page h3,
        .pc-page h4,
        .pc-page p {
          margin:0;
          line-height:1.6;
        }

        .pc-page small {
          color:#b3a58d;
          line-height:1.6;
        }

        .pc-page button,
        .pc-page input,
        .pc-page select {
          font:inherit;
        }

        .pc-page button {
          cursor:pointer;
          border:1px solid #51442f;
          color:#e7d4ad;
          background:#252117;
          border-radius:9px;
          padding:12px 18px;
          line-height:1.5;
        }

        .pc-page button:hover {
          border-color:#d5ad6b;
          background:#352b1d;
        }

        .pc-page a {
          color:#e8c78d;
          text-decoration:none;
        }

        .pc-hero {
          padding:30px;
          border:1px solid #403829;
          border-radius:12px;
          background:linear-gradient(
            135deg,#302719,#17140f
          );
          margin-bottom:22px;
        }

        .pc-hero small {
          color:#d5ad6b;
          letter-spacing:3px;
          font-size:11px;
        }

        .pc-hero h2 {
          font-size:28px;
          margin:10px 0;
          color:#f5eddd;
        }

        .pc-hero p {
          font-size:14px;
          color:#b3a58d;
        }

        .pc-brand-grid {
          display:grid;
          grid-template-columns:
            repeat(4,minmax(0,1fr));
          gap:15px;
        }

        .pc-page .pc-brand {
          min-height:155px;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          gap:10px;
          padding:22px 12px;
          background:linear-gradient(
            145deg,#292319,#191610
          );
          transition:
            transform .18s,
            border-color .18s;
        }

        .pc-page .pc-brand:hover {
          transform:translateY(-3px);
          border-color:#d5ad6b;
        }

        .pc-brand-name {
          color:#ebd2a5;
          font-size:25px;
          font-weight:800;
          line-height:1.3;
          text-align:center;
        }

        .pc-search {
          width:100%;
          display:block;
          border:1px solid #51442f;
          border-radius:10px;
          background:#211d15;
          color:#f4eee1;
          padding:16px 20px;
          outline:none;
          margin:0 0 18px;
          line-height:1.5;
        }

        .pc-search:focus {
          border-color:#d5ad6b;
        }

        .pc-search::placeholder {
          color:#91836e;
        }

        .pc-toolbar {
          display:flex;
          align-items:center;
          flex-wrap:wrap;
          gap:10px;
          margin-bottom:18px;
        }

        .pc-page .pc-active {
          background:#d5ad6b;
          color:#1a160e;
          border-color:#d5ad6b;
          font-weight:700;
        }

        .pc-grid {
          display:grid;
          grid-template-columns:
            repeat(4,minmax(0,1fr));
          gap:16px;
          margin-top:20px;
        }

        .pc-page .pc-camera-card {
          display:flex;
          flex-direction:column;
          align-items:stretch;
          text-align:left;
          overflow:hidden;
          padding:0;
          background:#1e1a13;
          border:1px solid #403829;
          border-radius:12px;
          min-width:0;
        }

        .pc-camera-card:hover {
          border-color:#d5ad6b;
        }

        .pc-image {
          width:100%;
          aspect-ratio:4/3;
          background:#e9e5dc;
          display:flex;
          align-items:center;
          justify-content:center;
          overflow:hidden;
        }

        .pc-image img {
          width:100%;
          height:100%;
          object-fit:contain;
          padding:12px;
        }

        .pc-no-image {
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          width:100%;
          height:100%;
          min-height:120px;
          background:#292319;
          color:#d5ad6b;
          gap:10px;
        }

        .pc-no-image span {
          font-size:42px;
          line-height:1.2;
        }

        .pc-card-info {
          padding:17px;
          display:flex;
          flex-direction:column;
          gap:9px;
          flex:1;
        }

        .pc-card-info h3 {
          font-size:17px;
          color:#f1e5d0;
          overflow-wrap:anywhere;
        }

        .pc-tag {
          display:inline-block;
          align-self:flex-start;
          padding:5px 9px;
          border-radius:6px;
          color:#e3c38b;
          background:#393020;
          font-size:11px;
          line-height:1.5;
        }

        .pc-card-info p {
          color:#a99d87;
          font-size:12px;
          line-height:1.7;
          display:-webkit-box;
          -webkit-line-clamp:2;
          -webkit-box-orient:vertical;
          overflow:hidden;
        }

        .pc-more {
          color:#d5ad6b;
          font-size:12px;
          margin-top:auto;
          padding-top:6px;
        }

        .pc-note {
          padding:16px;
          margin:14px 0;
          border:1px solid #4e412e;
          border-radius:9px;
          background:#292319;
          color:#d8c29b;
          font-size:13px;
          line-height:1.8;
        }

        .pc-detail {
          background:#1c1912;
          border:1px solid #403829;
          border-radius:12px;
          padding:26px;
          margin-bottom:18px;
        }

        .pc-detail-top {
          display:grid;
          grid-template-columns:
            minmax(0,1fr) minmax(0,1fr);
          gap:28px;
          align-items:start;
        }

        .pc-detail-image {
          min-height:300px;
          aspect-ratio:4/3;
          display:flex;
          align-items:center;
          justify-content:center;
          border-radius:10px;
          background:#e9e5dc;
          overflow:hidden;
        }

        .pc-detail-image img {
          width:100%;
          height:100%;
          object-fit:contain;
          padding:22px;
        }

        .pc-detail-info {
          display:flex;
          flex-direction:column;
          gap:16px;
          min-width:0;
        }

        .pc-detail-info h2 {
          font-size:32px;
          color:#f4ead6;
          line-height:1.35;
          overflow-wrap:anywhere;
        }

        .pc-detail-info p {
          font-size:14px;
          line-height:1.9;
          color:#c8bba4;
          white-space:pre-line;
        }

        .pc-detail h3 {
          color:#e9ca91;
          font-size:20px;
          margin-bottom:18px;
        }

        .pc-spec-grid {
          display:grid;
          grid-template-columns:
            repeat(3,minmax(0,1fr));
          gap:12px;
        }

        .pc-spec {
          padding:18px;
          background:#292319;
          border:1px solid #493d2a;
          border-radius:9px;
          display:flex;
          flex-direction:column;
          gap:10px;
          min-width:0;
        }

        .pc-spec strong {
          font-size:18px;
          color:#e8c78d;
          line-height:1.5;
          overflow-wrap:anywhere;
        }

        .pc-link-grid {
          display:grid;
          grid-template-columns:
            repeat(3,minmax(0,1fr));
          gap:14px;
        }

        .pc-page .pc-link {
          display:flex;
          flex-direction:column;
          gap:12px;
          padding:22px;
          border:1px solid #51442f;
          border-radius:10px;
          background:#292319;
          color:#e8c78d;
          transition:background .2s;
        }

        .pc-page .pc-link:hover {
          background:#403321;
          border-color:#d5ad6b;
        }

        .pc-link strong {
          font-size:17px;
          line-height:1.5;
        }

        .pc-link span {
          font-size:13px;
          line-height:1.7;
          color:#b3a58d;
        }

        .pc-center {
          display:flex;
          justify-content:center;
          margin:24px 0;
        }

        @media(max-width:1200px) {
          .pc-grid,
          .pc-brand-grid {
            grid-template-columns:
              repeat(3,minmax(0,1fr));
          }
        }

        @media(max-width:850px) {
          .pc-grid,
          .pc-brand-grid,
          .pc-spec-grid {
            grid-template-columns:
              repeat(2,minmax(0,1fr));
          }

          .pc-detail-top,
          .pc-link-grid {
            grid-template-columns:1fr;
          }
        }

        @media(max-width:500px) {
          .pc-hero,
          .pc-detail {
            padding:16px;
          }

          .pc-brand-name {
            font-size:18px;
          }

          .pc-page .pc-brand {
            min-height:125px;
          }

          .pc-card-info {
            padding:12px;
          }

          .pc-card-info h3 {
            font-size:14px;
          }

          .pc-detail-image {
            min-height:180px;
          }

          .pc-detail-info h2 {
            font-size:25px;
          }
        }
      `}</style>

      {/* 첫 번째 화면: 브랜드 선택 */}
      {!brand && (
        <>
          <div className="pc-hero">
            <small>CAMERA DATABASE</small>

            <h2>
              어떤 브랜드의 카메라를 찾으시나요?
            </h2>

            <p>
              제조사를 선택하여 디지털 카메라의
              다양한 모델을 탐색하세요.
            </p>
          </div>

          <input
            className="pc-search"
            value={brandQuery}
            onChange={event =>
              setBrandQuery(event.target.value)
            }
            placeholder="브랜드 검색 · 캐논, 소니, 니콘..."
          />

          <div className="pc-toolbar">
            <small>
              총 {filteredBrands.length}개 브랜드
              · 디지털 카메라 전용
            </small>
          </div>

          <div className="pc-brand-grid">
            {filteredBrands.map(item => (
              <button
                className="pc-brand"
                key={item.name}
                onClick={() => selectBrand(item)}
              >
                <div className="pc-brand-name">
                  {item.name}
                </div>

                <small>{item.korean}</small>

                <span className="pc-tag">
                  카메라 탐색 →
                </span>
              </button>
            ))}
          </div>

          {!filteredBrands.length && (
            <div className="pc-note">
              검색 결과가 없습니다.
            </div>
          )}
        </>
      )}

      {/* 두 번째 화면: 카메라 목록 */}
      {brand && !selected && (
        <>
          <div className="pc-toolbar">
            <button onClick={goBack}>
              ← 브랜드 선택
            </button>

            <small>
              CAMERA DATABASE / {brand.name}
            </small>
          </div>

          <div className="pc-hero">
            <small>{brand.name.toUpperCase()}</small>

            <h2>{brand.korean} 카메라</h2>

            <p>
              모델명을 검색하거나 종류별로
              카메라를 탐색할 수 있습니다.
            </p>
          </div>

          <input
            className="pc-search"
            value={query}
            onChange={event => {
              setQuery(event.target.value)
              setVisibleCount(24)
            }}
            placeholder="모델명 검색 · 예: R5, A7 IV, Z8"
          />

          <div className="pc-toolbar">
            {categories.map(item => (
              <button
                key={item}
                className={
                  category === item
                    ? 'pc-active'
                    : ''
                }
                onClick={() => {
                  setCategory(item)
                  setVisibleCount(24)
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="pc-toolbar">
            <small>
              검색 결과 {filteredCameras.length}개
            </small>

            <button
              onClick={() =>
                setRefresh(old => old + 1)
              }
            >
              ↻ API 새로고침
            </button>
          </div>

          {loading && (
            <div className="pc-note">
              {brand.name} 카메라 정보를
              API에서 불러오고 있습니다...
            </div>
          )}

          {searching && (
            <div className="pc-note">
              추가 카메라 모델을 검색하고 있습니다...
            </div>
          )}

          {error && (
            <div className="pc-note">
              {error}
            </div>
          )}

          {notice && (
            <div className="pc-note">
              {notice}
            </div>
          )}

          <div className="pc-grid">
            {filteredCameras
              .slice(0, visibleCount)
              .map(camera => (
                <button
                  className="pc-camera-card"
                  key={camera.id}
                  onClick={() => {
                    setSelected(camera)
                    setDetail(null)
                    scrollTop()
                  }}
                >
                  <div className="pc-image">
                    <CameraImage
                      src={camera.image}
                      name={camera.title}
                    />
                  </div>

                  <div className="pc-card-info">
                    <span className="pc-tag">
                      {camera.type}
                    </span>

                    <h3>{camera.title}</h3>

                    <p>
                      {camera.description ||
                        '디지털 카메라'}
                    </p>

                    <div className="pc-more">
                      상세 정보 보기 →
                    </div>
                  </div>
                </button>
              ))}
          </div>

          {!loading &&
            !searching &&
            !filteredCameras.length && (
              <div className="pc-note">
                해당 모델의 정보를 찾지 못했습니다.
                모델명을 짧게 입력하거나
                종류 필터를 전체로 변경해 주세요.
              </div>
            )}

          {filteredCameras.length > visibleCount && (
            <div className="pc-center">
              <button
                onClick={() =>
                  setVisibleCount(old => old + 24)
                }
              >
                카메라 더 보기
                {' '}
                ({visibleCount}/
                {filteredCameras.length})
              </button>
            </div>
          )}
        </>
      )}

      {/* 세 번째 화면: 카메라 상세 정보 */}
      {brand && selected && currentDetail && (
        <>
          <div className="pc-toolbar">
            <button onClick={goBack}>
              ← 카메라 목록
            </button>

            <small>
              {brand.name} / {selected.title}
            </small>
          </div>

          <div className="pc-detail">
            <div className="pc-detail-top">
              <div className="pc-detail-image">
                <CameraImage
                  src={currentDetail.image}
                  name={selected.title}
                />
              </div>

              <div className="pc-detail-info">
                <small>
                  {brand.name.toUpperCase()}
                </small>

                <h2>{selected.title}</h2>

                <span className="pc-tag">
                  {selected.type}
                </span>

                <p>
                  {currentDetail.description ||
                    '등록된 제품 설명이 없습니다.'}
                </p>

                <small>
                  한국어 문서가 없는 제품은
                  원문 설명이 표시됩니다.
                </small>
              </div>
            </div>
          </div>

          <div className="pc-detail">
            <h3>카메라 주요 사양</h3>

            {detailLoading && (
              <div className="pc-note">
                Wikidata에서 상세 사양을
                불러오고 있습니다...
              </div>
            )}

            {detailError && (
              <div className="pc-note">
                {detailError}
              </div>
            )}

            <div className="pc-spec-grid">
              <div className="pc-spec">
                <small>브랜드</small>
                <strong>{brand.name}</strong>
              </div>

              <div className="pc-spec">
                <small>모델명</small>
                <strong>{selected.title}</strong>
              </div>

              {currentDetail.specs.map(
                (spec, index) => (
                  <div
                    className="pc-spec"
                    key={`${spec.label}-${index}`}
                  >
                    <small>{spec.label}</small>

                    <strong>{spec.value}</strong>
                  </div>
                )
              )}
            </div>

            {!detailLoading &&
              currentDetail.specs.length <= 1 && (
                <div className="pc-note">
                  해당 모델의 구조화된 상세 사양이
                  Wikidata에 충분히 등록되어 있지 않습니다.
                  아래 공식 홈페이지와 제품 검색에서
                  자세한 사양을 확인할 수 있습니다.
                </div>
              )}
          </div>

          <div className="pc-detail">
            <h3>이 카메라로 어떤 사진을 찍을까요?</h3>

            <div className="pc-spec-grid">
              <div className="pc-spec">
                <small>촬영 분야</small>

                <strong>
                  {selected.type === '중형'
                    ? '풍경 · 스튜디오'
                    : selected.type === '콤팩트'
                    ? '일상 · 여행 · 스냅'
                    : '풍경 · 인물 · 일상'}
                </strong>
              </div>

              <div className="pc-spec">
                <small>촬영 방식</small>

                <strong>
                  {selected.type === 'DSLR'
                    ? '광학 뷰파인더 활용'
                    : selected.type === '미러리스'
                    ? '전자식 화면 활용'
                    : '제품별 촬영 방식 확인'}
                </strong>
              </div>

              <div className="pc-spec">
                <small>렌즈 선택</small>

                <strong>
                  {selected.type === 'DSLR' ||
                  selected.type === '미러리스'
                    ? '마운트 호환성 확인'
                    : '제품별 렌즈 사양 확인'}
                </strong>
              </div>
            </div>

            <div className="pc-note">
              촬영 분야는 카메라 종류에 따른
              일반적인 활용 예시입니다.
              실제 성능과 지원 기능은
              제품별 공식 사양을 확인하세요.
            </div>
          </div>

          <div className="pc-detail">
            <h3>이 카메라 더 알아보기</h3>

            <div className="pc-link-grid">
              <a
                className="pc-link"
                href={brand.website}
                target="_blank"
                rel="noreferrer"
              >
                <strong>제조사 공식 홈페이지 ↗</strong>

                <span>
                  공식 제품 정보, 사용 설명서,
                  렌즈 및 액세서리 확인
                </span>
              </a>

              <a
                className="pc-link"
                href={
                  'https://www.google.com/search?q=' +
                  encodeURIComponent(
                    selected.title +
                    ' official specifications'
                  )
                }
                target="_blank"
                rel="noreferrer"
              >
                <strong>제품 상세 사양 검색 ↗</strong>

                <span>
                  센서, 화소, ISO, 셔터스피드,
                  영상 성능 및 제품 리뷰 검색
                </span>
              </a>

              <a
                className="pc-link"
                href={currentDetail.url}
                target="_blank"
                rel="noreferrer"
              >
                <strong>카메라 백과사전 ↗</strong>

                <span>
                  제품의 역사와 특징,
                  관련 모델 정보 확인
                </span>
              </a>

              <a
                className="pc-link"
                href={
                  'https://www.youtube.com/results?search_query=' +
                  encodeURIComponent(
                    selected.title + ' 카메라 리뷰'
                  )
                }
                target="_blank"
                rel="noreferrer"
              >
                <strong>제품 영상 리뷰 ↗</strong>

                <span>
                  실제 사용 후기와
                  카메라 조작 방법 확인
                </span>
              </a>

              <a
                className="pc-link"
                href={
                  'https://www.google.com/search?q=' +
                  encodeURIComponent(
                    selected.title + ' sample photos'
                  )
                }
                target="_blank"
                rel="noreferrer"
              >
                <strong>실제 촬영 사진 검색 ↗</strong>

                <span>
                  해당 모델로 촬영한
                  사진 예시 찾아보기
                </span>
              </a>

              <a
                className="pc-link"
                href={
                  'https://search.naver.com/search.naver?query=' +
                  encodeURIComponent(
                    selected.title + ' 카메라 사용 후기'
                  )
                }
                target="_blank"
                rel="noreferrer"
              >
                <strong>블로그 및 사용 후기 ↗</strong>

                <span>
                  국내 사용자 리뷰와
                  제품별 활용 방법 검색
                </span>
              </a>
            </div>
          </div>
        </>
      )}

      <div className="pc-note">
        데이터 제공:
        {' '}
        <a
          href="https://www.wikidata.org/"
          target="_blank"
          rel="noreferrer"
        >
          Wikidata
        </a>

        {' · '}

        <a
          href="https://www.wikipedia.org/"
          target="_blank"
          rel="noreferrer"
        >
          Wikipedia
        </a>

        {' · '}

        <a
          href="https://commons.wikimedia.org/"
          target="_blank"
          rel="noreferrer"
        >
          Wikimedia Commons
        </a>

        <br />

        기본 모델 목록을 바탕으로 공개 API에서
        제품 정보와 사진을 조회합니다.
        추가 모델은 검색을 통해 탐색할 수 있습니다.

        <br />

        필름카메라는 검색 대상에서 제외하며,
        등록되지 않은 사양은 임의로 생성하지 않습니다.
        이미지별 저작권 및 라이선스는
        원본 문서에서 확인할 수 있습니다.
      </div>
    </section>
  )
}

export default CameraPage
