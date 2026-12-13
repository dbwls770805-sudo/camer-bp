

import { useEffect, useState } from 'react'

type Film = {
  brand: string
  name: string
  iso: number
  format: string
  type: string
  process: string
  categories: string[]
  description: string
}

type Photo = {
  url: string
  source: string
}

const categories = [
  { name: '전체', icon: '▦', desc: '모든 필름 탐색' },
  { name: '컬러', icon: '◉', desc: '풍부하고 자연스러운 색감' },
  { name: '흑백', icon: '◐', desc: '명암과 클래식한 분위기' },
  { name: '고해상도', icon: '◇', desc: '미세입자와 선명한 디테일' },
  { name: '야간·고감도', icon: '☾', desc: '빛이 부족한 촬영 환경' },
  { name: '인물', icon: '◎', desc: '부드러운 색조와 피부색' },
  { name: '풍경', icon: '△', desc: '자연과 여행 사진' },
  { name: '특수 색감', icon: '✦', desc: '개성 있는 색 표현' },
  { name: '슬라이드', icon: '▣', desc: '선명한 양화 필름' },
  { name: '즉석', icon: '▧', desc: '인스탁스와 폴라로이드' },
  { name: '입문자', icon: '☆', desc: '일상 촬영과 필름 연습' },
]

function makeFilm(
  brand: string,
  name: string,
  iso: number,
  format: string,
  type: string,
  process: string,
  tags: string,
  description: string
): Film {
  return {
    brand,
    name,
    iso,
    format,
    type,
    process,
    categories: tags.split('|'),
    description,
  }
}

const films: Film[] = [
  makeFilm('Kodak', 'Gold 200', 200, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|입문자|풍경|인물', '따뜻한 색감과 클래식한 분위기. 여행과 일상 촬영에 적합합니다.'),
  makeFilm('Kodak', 'ColorPlus 200', 200, '35mm', '컬러 네거티브', 'C-41', '컬러|입문자', '자연스러운 색감과 빈티지한 분위기의 일상용 필름입니다.'),
  makeFilm('Kodak', 'UltraMax 400', 400, '35mm', '컬러 네거티브', 'C-41', '컬러|입문자|인물', '다양한 조명 조건에서 활용할 수 있는 범용 필름입니다.'),
  makeFilm('Kodak', 'Portra 160', 160, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|인물|고해상도', '미세한 입자와 부드러운 피부색이 특징입니다.'),
  makeFilm('Kodak', 'Portra 400', 400, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|인물|풍경', '자연스러운 피부색과 폭넓은 노출 관용도를 갖춘 필름입니다.'),
  makeFilm('Kodak', 'Portra 800', 800, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|인물|야간·고감도', '저조도 환경과 인물 촬영에 활용하기 좋습니다.'),
  makeFilm('Kodak', 'Ektar 100', 100, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|고해상도|풍경', '높은 채도와 매우 미세한 입자가 특징입니다.'),
  makeFilm('Kodak', 'Pro Image 100', 100, '35mm', '컬러 네거티브', 'C-41', '컬러|인물|입문자', '밝은 야외와 일상적인 인물 촬영에 적합합니다.'),
  makeFilm('Kodak', 'Tri-X 400', 400, '35mm / 120', '흑백', '흑백 현상', '흑백|인물|입문자', '전통적인 입자감과 풍부한 흑백 계조가 특징입니다.'),
  makeFilm('Kodak', 'T-Max 100', 100, '35mm / 120', '흑백', '흑백 현상', '흑백|고해상도|풍경', '미세입자와 섬세한 디테일을 표현합니다.'),
  makeFilm('Kodak', 'T-Max 400', 400, '35mm / 120', '흑백', '흑백 현상', '흑백|고해상도', '감도와 미세입자의 균형이 좋은 흑백 필름입니다.'),
  makeFilm('Kodak', 'T-Max P3200', 3200, '35mm', '흑백', '흑백 현상', '흑백|야간·고감도', '저조도 촬영용 필름입니다. 3200은 대표적인 촬영 EI입니다.'),
  makeFilm('Kodak', 'Ektachrome E100', 100, '35mm / 120', '슬라이드', 'E-6', '슬라이드|컬러|고해상도|풍경', '미세입자와 선명한 색 표현을 제공하는 양화 필름입니다.'),

  makeFilm('Fujifilm', '200', 200, '35mm', '컬러 네거티브', 'C-41', '컬러|입문자|풍경', '밝은 야외와 일상 촬영에 활용하기 좋습니다.'),
  makeFilm('Fujifilm', '400', 400, '35mm', '컬러 네거티브', 'C-41', '컬러|입문자', '여행과 일상 등 다양한 환경에서 사용할 수 있습니다.'),
  makeFilm('Fujifilm', 'Superia X-TRA 400', 400, '35mm', '컬러 네거티브', 'C-41', '컬러|입문자', '생동감 있는 색감의 컬러 필름입니다. 단종 및 재고 여부를 확인해야 합니다.'),
  makeFilm('Fujifilm', 'Velvia 50', 50, '35mm / 120', '슬라이드', 'E-6', '슬라이드|컬러|고해상도|풍경', '높은 채도와 강한 색 표현으로 풍경 촬영에 활용됩니다.'),
  makeFilm('Fujifilm', 'Velvia 100', 100, '35mm / 120', '슬라이드', 'E-6', '슬라이드|컬러|풍경|고해상도', '풍부한 색감의 슬라이드 필름입니다. 지역별 판매 여부를 확인하세요.'),
  makeFilm('Fujifilm', 'Provia 100F', 100, '35mm / 120', '슬라이드', 'E-6', '슬라이드|컬러|고해상도|풍경', '균형 잡힌 색조와 섬세한 디테일이 특징입니다.'),
  makeFilm('Fujifilm', 'Neopan Acros II', 100, '35mm / 120', '흑백', '흑백 현상', '흑백|고해상도|풍경', '미세한 입자와 부드러운 흑백 계조를 표현합니다.'),

  makeFilm('Ilford', 'HP5 Plus 400', 400, '35mm / 120', '흑백', '흑백 현상', '흑백|입문자|인물', '거리 사진과 일상 촬영에 활용하기 좋은 흑백 필름입니다.'),
  makeFilm('Ilford', 'FP4 Plus 125', 125, '35mm / 120', '흑백', '흑백 현상', '흑백|고해상도|풍경', '밝은 환경에서 섬세한 흑백 사진을 표현합니다.'),
  makeFilm('Ilford', 'Delta 100', 100, '35mm / 120', '흑백', '흑백 현상', '흑백|고해상도|풍경', '매우 미세한 입자와 선명한 디테일이 특징입니다.'),
  makeFilm('Ilford', 'Delta 400', 400, '35mm / 120', '흑백', '흑백 현상', '흑백|고해상도|인물', '감도와 입자감의 균형이 좋은 흑백 필름입니다.'),
  makeFilm('Ilford', 'Delta 3200', 3200, '35mm / 120', '흑백', '흑백 현상', '흑백|야간·고감도', '어두운 환경에서 활용합니다. 실제 ISO는 1000이며 EI 3200 촬영이 가능합니다.'),
  makeFilm('Ilford', 'Pan F Plus 50', 50, '35mm / 120', '흑백', '흑백 현상', '흑백|고해상도|풍경', '충분한 빛에서 매우 섬세한 표현이 가능합니다.'),
  makeFilm('Ilford', 'XP2 Super 400', 400, '35mm / 120', '흑백', 'C-41', '흑백|입문자|인물', '컬러 네거티브 현상 방식으로 처리할 수 있는 흑백 필름입니다.'),

  makeFilm('CineStill', '50D', 50, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|고해상도|특수 색감|풍경', '밝은 주간 환경에서 영화 같은 색감을 표현합니다.'),
  makeFilm('CineStill', '400D', 400, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|특수 색감|인물', '주간 촬영에 활용할 수 있는 영화풍 컬러 필름입니다.'),
  makeFilm('CineStill', '800T', 800, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|야간·고감도|특수 색감', '텅스텐 조명에 맞춰진 필름으로 야간 도시 사진에 활용됩니다.'),

  makeFilm('Lomography', 'Color Negative 100', 100, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|풍경', '밝은 야외에서 풍부한 색상을 표현합니다.'),
  makeFilm('Lomography', 'Color Negative 400', 400, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|입문자', '일상과 여행에 활용하기 좋은 필름입니다.'),
  makeFilm('Lomography', 'Color Negative 800', 800, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|야간·고감도', '빛이 부족한 환경에서 활용할 수 있습니다.'),
  makeFilm('Lomography', 'LomoChrome Purple', 400, '35mm / 120 / 110', '특수 컬러', 'C-41', '컬러|특수 색감', '녹색 계열을 보라색으로 표현합니다. EI 100~400으로 활용됩니다.'),
  makeFilm('Lomography', 'LomoChrome Metropolis', 400, '35mm / 120 / 110', '특수 컬러', 'C-41', '컬러|특수 색감', '낮은 채도와 독특한 도시 분위기를 표현합니다. EI 100~400으로 활용됩니다.'),
  makeFilm('Lomography', 'LomoChrome Turquoise', 400, '35mm / 120 / 110', '특수 컬러', 'C-41', '컬러|특수 색감', '청록색 계열의 독특한 색상 변화를 표현합니다. EI 100~400으로 활용됩니다.'),
  makeFilm('Lomography', 'Tiger 200', 200, '110', '컬러 네거티브', 'C-41', '컬러|입문자', '110 포켓카메라용 컬러 필름입니다.'),
  makeFilm('Lomography', 'Orca 100', 100, '110', '흑백', '흑백 현상', '흑백', '110 포켓카메라용 흑백 필름입니다.'),

  makeFilm('Kentmere', 'Pan 100', 100, '35mm / 120', '흑백', '흑백 현상', '흑백|입문자|풍경', '밝은 환경에서 활용할 수 있는 흑백 필름입니다.'),
  makeFilm('Kentmere', 'Pan 400', 400, '35mm / 120', '흑백', '흑백 현상', '흑백|입문자', '일상적인 흑백 촬영과 연습에 적합합니다.'),

  makeFilm('Foma', 'Fomapan 100', 100, '35mm / 120', '흑백', '흑백 현상', '흑백|입문자|풍경', '전통적인 흑백 표현에 적합합니다.'),
  makeFilm('Foma', 'Fomapan 200', 200, '35mm / 120', '흑백', '흑백 현상', '흑백|입문자', '다양한 야외 촬영에 활용할 수 있습니다.'),
  makeFilm('Foma', 'Fomapan 400', 400, '35mm / 120', '흑백', '흑백 현상', '흑백|입문자', '거리 사진과 일상적인 흑백 촬영에 활용됩니다.'),

  makeFilm('Rollei', 'Retro 80S', 80, '35mm / 120', '흑백', '흑백 현상', '흑백|고해상도|풍경', '미세입자와 높은 선명도가 특징입니다.'),
  makeFilm('Rollei', 'Retro 400S', 400, '35mm / 120', '흑백', '흑백 현상', '흑백|특수 색감', '강한 대비의 흑백 표현에 활용할 수 있습니다.'),
  makeFilm('Rollei', 'Infrared 400', 400, '35mm / 120', '흑백', '흑백 현상', '흑백|특수 색감|풍경', '적절한 필터를 사용하면 적외선 표현이 가능한 필름입니다.'),

  makeFilm('Harman', 'Phoenix 200', 200, '35mm / 120', '컬러 네거티브', 'C-41', '컬러|특수 색감', '강한 대비와 독특한 입자감을 표현하는 컬러 필름입니다.'),

  makeFilm('Fujifilm', 'Instax Mini Color', 800, 'Instax Mini', '즉석 컬러', '자동 현상', '즉석|컬러|입문자', '인스탁스 미니 카메라용 컬러 즉석필름입니다.'),
  makeFilm('Fujifilm', 'Instax Mini Monochrome', 800, 'Instax Mini', '즉석 흑백', '자동 현상', '즉석|흑백', '인스탁스 미니 전용 흑백 필름입니다.'),
  makeFilm('Fujifilm', 'Instax Square Color', 800, 'Instax Square', '즉석 컬러', '자동 현상', '즉석|컬러', '정사각형 즉석사진을 촬영하는 필름입니다.'),
  makeFilm('Fujifilm', 'Instax Wide Color', 800, 'Instax Wide', '즉석 컬러', '자동 현상', '즉석|컬러', '넓은 화면의 즉석사진을 표현합니다.'),
  makeFilm('Fujifilm', 'Instax Wide Monochrome', 800, 'Instax Wide', '즉석 흑백', '자동 현상', '즉석|흑백', '인스탁스 와이드 전용 흑백 필름입니다.'),

  makeFilm('Polaroid', 'Color i-Type', 640, 'i-Type', '즉석 컬러', '자동 현상', '즉석|컬러', '최신 i-Type 카메라용 배터리 없는 필름입니다.'),
  makeFilm('Polaroid', 'B&W i-Type', 640, 'i-Type', '즉석 흑백', '자동 현상', '즉석|흑백', 'i-Type 카메라용 흑백 즉석필름입니다.'),
  makeFilm('Polaroid', 'Color 600', 640, 'Polaroid 600', '즉석 컬러', '자동 현상', '즉석|컬러', '배터리가 포함된 600 규격 즉석필름입니다.'),
  makeFilm('Polaroid', 'B&W 600', 640, 'Polaroid 600', '즉석 흑백', '자동 현상', '즉석|흑백', '600 규격의 흑백 즉석필름입니다.'),
  makeFilm('Polaroid', 'Color SX-70', 160, 'SX-70', '즉석 컬러', '자동 현상', '즉석|컬러', 'SX-70 카메라용 저감도 즉석필름입니다.'),
  makeFilm('Polaroid', 'Go Color', 640, 'Polaroid Go', '즉석 컬러', '자동 현상', '즉석|컬러', 'Polaroid Go 카메라 전용 소형 필름입니다.'),
]

const photoCache = new Map<string, Photo[]>()

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9가-힣]/g, '')
}

function fullName(film: Film) {
  return `${film.brand} ${film.name}`
}

function google(query: string) {
  return 'https://www.google.com/search?q=' +
    encodeURIComponent(query)
}

function imageSearch(query: string) {
  return 'https://www.google.com/search?tbm=isch&q=' +
    encodeURIComponent(query)
}

async function loadPhotos(
  film: Film,
  sample: boolean,
  signal: AbortSignal
): Promise<Photo[]> {
  const name = fullName(film)
  const cacheKey = `${name}-${sample}`

  const cached = photoCache.get(cacheKey)
  if (cached) return cached

  const searches = sample
    ? [`"${name}" photograph`, `"${name}" sample`]
    : [`"${name}" film`, `"${name}"`]

  type Page = {
    title: string
    imageinfo?: {
      thumburl?: string
      descriptionurl?: string
      mime?: string
    }[]
  }

  for (const search of searches) {
    const params = new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrsearch: search,
      gsrnamespace: '6',
      gsrlimit: '30',
      prop: 'imageinfo',
      iiprop: 'url|mime',
      iiurlwidth: '650',
      format: 'json',
      formatversion: '2',
      origin: '*',
    })

    const response = await fetch(
      'https://commons.wikimedia.org/w/api.php?' + params,
      { signal }
    )

    if (!response.ok) continue

    const data = await response.json()
    const pages: Page[] = data.query?.pages || []

    const productWords =
      /cartridge|canister|cassette|packaging|package|box|film roll|film pack|film stock/i

    const sampleWords =
      /taken with|shot on|photographed|sample|scanned|photograph|landscape|portrait|street/i

    const matches = pages.filter(page => {
      const title = page.title
      const info = page.imageinfo?.[0]

      if (!info?.thumburl) return false
      if (!info.mime?.startsWith('image/')) return false
      if (info.mime === 'image/svg+xml') return false

      if (!normalize(title).includes(normalize(name))) {
        return false
      }

      if (sample) {
        return sampleWords.test(title) &&
          !productWords.test(title)
      }

      return productWords.test(title) &&
        !sampleWords.test(title)
    })

    const photos = matches
      .slice(0, sample ? 4 : 1)
      .map(page => ({
        url: page.imageinfo![0].thumburl!,
        source:
          page.imageinfo![0].descriptionurl ||
          'https://commons.wikimedia.org/wiki/' +
          encodeURIComponent(page.title),
      }))

    if (photos.length) {
      photoCache.set(cacheKey, photos)
      return photos
    }
  }

  return []
}

function usePhotos(film: Film, sample = false) {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    setPhotos([])
    setLoading(true)

    loadPhotos(film, sample, controller.signal)
      .then(result => {
        if (!controller.signal.aborted) {
          setPhotos(result)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setPhotos([])
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [film, sample])

  return { photos, loading }
}

function FilmImage({ film }: { film: Film }) {
  const { photos, loading } = usePhotos(film)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [film])

  return (
    <div className="fi-image">
      {photos[0] && !failed ? (
        <img
          src={photos[0].url}
          alt={fullName(film)}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="fi-placeholder">
          <svg viewBox="0 0 100 140" width="75">
            <rect
              x="18"
              y="15"
              width="64"
              height="115"
              rx="10"
              fill="#30291d"
              stroke="#bda06b"
              strokeWidth="2"
            />
            <rect
              x="35"
              y="5"
              width="30"
              height="14"
              rx="4"
              fill="#75634a"
            />
            <rect
              x="23"
              y="38"
              width="54"
              height="66"
              rx="4"
              fill="#bda06b"
            />
            <text
              x="50"
              y="65"
              textAnchor="middle"
              fontSize="12"
              fill="#17140f"
            >
              FILM
            </text>
            <text
              x="50"
              y="85"
              textAnchor="middle"
              fontSize="20"
              fill="#17140f"
            >
              {film.iso}
            </text>
          </svg>

          <strong>{fullName(film)}</strong>

          <small>
            {loading
              ? '제품 사진 검색 중...'
              : '실물 사진 미등록 · 안내용 아이콘'}
          </small>
        </div>
      )}
    </div>
  )
}

function FilmCard({
  film,
  onClick,
}: {
  film: Film
  onClick: () => void
}) {
  return (
    <button className="fi-card" onClick={onClick}>
      <FilmImage film={film} />

      <div className="fi-card-body">
        <small>{film.brand.toUpperCase()}</small>
        <h3>{film.name}</h3>

        <div className="fi-tags">
          <span>{film.type}</span>
          <span>ISO / EI {film.iso}</span>
        </div>

        <p>{film.description}</p>

        <small>{film.format}</small>

        <div className="fi-more">
          필름 자세히 알아보기 →
        </div>
      </div>
    </button>
  )
}

function FilmDetail({
  film,
  favorite,
  onFavorite,
}: {
  film: Film
  favorite: boolean
  onFavorite: () => void
}) {
  const { photos } = usePhotos(film)
  const samples = usePhotos(film, true)

  const environments = [
    film.categories.includes('풍경') ? '풍경·여행' : '',
    film.categories.includes('인물') ? '인물 촬영' : '',
    film.categories.includes('야간·고감도') ? '야간·실내' : '',
    film.categories.includes('특수 색감') ? '창작 사진' : '',
    film.iso <= 200 ? '밝은 야외' : '',
    film.iso === 400 ? '일상·흐린 날' : '',
  ].filter(Boolean)

  const setting =
    film.iso <= 100
      ? '맑은 야외에서 충분한 빛을 확보하세요.'
      : film.iso <= 200
      ? '주간 촬영에 활용하고 카메라 노출계를 확인하세요.'
      : film.iso <= 400
      ? '다양한 환경에서 활용하되 셔터속도를 확인하세요.'
      : '저조도에서 활용할 수 있지만 필요한 경우 삼각대를 사용하세요.'

  const specs = [
    ['제조사', film.brand],
    ['제품명', film.name],
    ['감도 ISO / EI', String(film.iso)],
    ['필름 종류', film.type],
    ['필름 규격', film.format],
    ['현상 방식', film.process],
  ]

  return (
    <>
      <div className="fi-panel">
        <div className="fi-detail-top">
          <FilmImage film={film} />

          <div className="fi-detail-text">
            <small>{film.brand.toUpperCase()}</small>
            <h2>{film.name}</h2>

            <div className="fi-tags">
              {film.categories.map(category => (
                <span key={category}>{category}</span>
              ))}
            </div>

            <p>{film.description}</p>

            <button
              className={favorite ? 'fi-active' : ''}
              onClick={onFavorite}
            >
              {favorite
                ? '★ 관심 필름에 저장됨'
                : '☆ 관심 필름 추가'}
            </button>

            {photos[0] && (
              <a
                href={photos[0].source}
                target="_blank"
                rel="noreferrer"
              >
                제품 사진 출처 및 라이선스 ↗
              </a>
            )}

            <a
              href={imageSearch(
                fullName(film) + ' film cartridge packaging'
              )}
              target="_blank"
              rel="noreferrer"
            >
              실제 제품 사진 더 보기 ↗
            </a>
          </div>
        </div>
      </div>

      <div className="fi-panel">
        <h3>필름 상세 사양</h3>

        <div className="fi-spec-grid">
          {specs.map(([label, value]) => (
            <div className="fi-spec" key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="fi-panel">
        <h3>필름의 주요 특징</h3>

        <div className="fi-spec-grid">
          <div className="fi-spec">
            <small>색상 표현</small>
            <strong>
              {film.type.includes('흑백')
                ? '흑백 계조'
                : film.categories.includes('특수 색감')
                ? '개성 있는 색감'
                : '컬러 표현'}
            </strong>
          </div>

          <div className="fi-spec">
            <small>입자 특성</small>
            <strong>
              {film.categories.includes('고해상도')
                ? '미세입자 중심'
                : '필름 및 현상 조건에 따라 다름'}
            </strong>
          </div>

          <div className="fi-spec">
            <small>저조도 활용</small>
            <strong>
              {film.iso >= 800
                ? '고감도'
                : film.iso >= 400
                ? '중고감도'
                : '충분한 빛 권장'}
            </strong>
          </div>
        </div>

        <p className="fi-note">
          필름의 실제 선명도와 입자감은 렌즈,
          노출, 현상 및 스캔 방식에 따라서도
          달라집니다.
        </p>
      </div>

      <div className="fi-panel">
        <h3>추천 촬영 환경</h3>

        <div className="fi-tags">
          {(environments.length
            ? environments
            : ['일상 촬영']
          ).map(environment => (
            <span key={environment}>
              {environment}
            </span>
          ))}
        </div>

        <p className="fi-note">{setting}</p>
      </div>

      <div className="fi-panel">
        <h3>필름 촬영 사진</h3>

        <p className="fi-muted">
          공개 이미지 API에서 해당 필름명으로
          검색한 촬영 예시 후보입니다.
          원본 설명에서 사용 필름을 확인하세요.
        </p>

        {samples.loading && (
          <p className="fi-note">
            촬영 사진을 검색하고 있습니다...
          </p>
        )}

        <div className="fi-sample-grid">
          {samples.photos.map(photo => (
            <a
              key={photo.url}
              href={photo.source}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={photo.url}
                alt={fullName(film) + ' 촬영 예시 후보'}
                loading="lazy"
              />
              <small>원본 및 라이선스 확인 ↗</small>
            </a>
          ))}
        </div>

        {!samples.loading && !samples.photos.length && (
          <p className="fi-note">
            공개 API에서 촬영 예시를 찾지 못했습니다.
            아래 사진 검색을 이용해 주세요.
          </p>
        )}

        <a
          className="fi-link"
          href={imageSearch(
            fullName(film) + ' film sample photos'
          )}
          target="_blank"
          rel="noreferrer"
        >
          이 필름으로 촬영한 사진 검색 ↗
        </a>
      </div>

      <div className="fi-panel">
        <h3>이 필름 더 알아보기</h3>

        <div className="fi-link-grid">
          <a
            className="fi-link"
            href={google(fullName(film) + ' official datasheet')}
            target="_blank"
            rel="noreferrer"
          >
            공식 제품 사양 ↗
          </a>

          <a
            className="fi-link"
            href={
              'https://search.naver.com/search.naver?query=' +
              encodeURIComponent(fullName(film) + ' 필름 색감 후기')
            }
            target="_blank"
            rel="noreferrer"
          >
            블로그 사용 후기 ↗
          </a>

          <a
            className="fi-link"
            href={
              'https://www.youtube.com/results?search_query=' +
              encodeURIComponent(fullName(film) + ' film review')
            }
            target="_blank"
            rel="noreferrer"
          >
            영상 리뷰 ↗
          </a>

          <a
            className="fi-link"
            href={google(fullName(film) + ' 필름 가격 판매')}
            target="_blank"
            rel="noreferrer"
          >
            판매 정보 및 가격 검색 ↗
          </a>
        </div>
      </div>
    </>
  )
}

function FilmPage(
  _props: { onMove?: (menu: any) => void }
) {
  const [category, setCategory] =
    useState<string | null>(null)

  const [brand, setBrand] = useState('전체')
  const [format, setFormat] = useState('전체')
  const [iso, setIso] = useState('전체')
  const [query, setQuery] = useState('')
  const [visible, setVisible] = useState(12)
  const [favoriteOnly, setFavoriteOnly] = useState(false)

  const [selected, setSelected] =
    useState<Film | null>(null)

  const [favorites, setFavorites] =
    useState<string[]>(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem(
            'photoshoot-favorite-films'
          ) || '[]'
        )

        return Array.isArray(saved)
          ? saved.filter(item => typeof item === 'string')
          : []
      } catch {
        return []
      }
    })

  useEffect(() => {
    try {
      localStorage.setItem(
        'photoshoot-favorite-films',
        JSON.stringify(favorites)
      )
    } catch {
      // 저장소 오류 시 화면 기능 유지
    }
  }, [favorites])

  function toggleFavorite(film: Film) {
    const name = fullName(film)

    setFavorites(previous =>
      previous.includes(name)
        ? previous.filter(item => item !== name)
        : [...previous, name]
    )
  }

  function scrollTop() {
    requestAnimationFrame(() => {
      document
        .querySelector('.fi-page')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    })
  }

  function resetFilters() {
    setBrand('전체')
    setFormat('전체')
    setIso('전체')
    setQuery('')
    setFavoriteOnly(false)
    setVisible(12)
  }

  function openCategory(name: string) {
    resetFilters()
    setSelected(null)
    setCategory(name)
    scrollTop()
  }

  function backToCategories() {
    resetFilters()
    setSelected(null)
    setCategory(null)
    scrollTop()
  }

  function openFilm(film: Film) {
    setSelected(film)
    scrollTop()
  }

  function backToFilms() {
    setSelected(null)
    scrollTop()
  }

  const categoryFilms = films.filter(film =>
    category === '전체' ||
    (
      category !== null &&
      film.categories.includes(category)
    )
  )

  const brands = [
    '전체',
    ...new Set(categoryFilms.map(film => film.brand)),
  ]

  const formats = [
    '전체',
    ...new Set(
      categoryFilms.flatMap(
        film => film.format.split(' / ')
      )
    ),
  ]

  const filtered = categoryFilms.filter(film => {
    const brandMatch =
      brand === '전체' || film.brand === brand

    const formatMatch =
      format === '전체' ||
      film.format.split(' / ').includes(format)

    const isoMatch =
      iso === '전체' ||
      (iso === 'low' && film.iso <= 100) ||
      (iso === 'medium' && film.iso > 100 && film.iso < 400) ||
      (iso === '400' && film.iso === 400) ||
      (iso === 'high' && film.iso > 400)

    const searchMatch = normalize(
      fullName(film) +
      film.type +
      film.categories.join(' ') +
      film.description
    ).includes(normalize(query))

    const favoriteMatch =
      !favoriteOnly ||
      favorites.includes(fullName(film))

    return (
      brandMatch &&
      formatMatch &&
      isoMatch &&
      searchMatch &&
      favoriteMatch
    )
  })

  const currentCategory = categories.find(
    item => item.name === category
  )

  const categoryTitle =
    category === '전체'
      ? '전체 필름'
      : `${category || ''} 필름`

  return (
    <section className="fi-page">
      <style>{`
        .fi-page {
          width: 100%;
          min-width: 0;
          padding: 10px 0 40px;
          color: #f4eee1;
          line-height: 1.65;
        }

        .fi-page * {
          box-sizing: border-box;
        }

        .fi-page h2,
        .fi-page h3,
        .fi-page p {
          margin: 0;
          line-height: 1.65;
        }

        .fi-page small {
          color: #b3a58d;
          line-height: 1.6;
        }

        .fi-page button,
        .fi-page input,
        .fi-page select {
          font: inherit;
          line-height: 1.5;
        }

        .fi-page button {
          cursor: pointer;
          color: #e7d4ad;
          background: #262117;
          border: 1px solid #51442f;
          border-radius: 9px;
          padding: 12px 17px;
        }

        .fi-page button:hover {
          border-color: #d5ad6b;
          background: #352b1d;
        }

        .fi-page a {
          color: #e8c78d;
          text-decoration: none;
        }

        .fi-hero {
          padding: 32px;
          border: 1px solid #403829;
          border-radius: 12px;
          background: linear-gradient(
            135deg, #302719, #17140f
          );
          margin-bottom: 22px;
        }

        .fi-hero small {
          color: #d5ad6b;
          letter-spacing: 3px;
          font-size: 11px;
        }

        .fi-hero h2 {
          font-size: 28px;
          margin: 12px 0;
          color: #f5eddd;
        }

        .fi-muted,
        .fi-hero p {
          color: #b3a58d;
          font-size: 14px;
        }

        .fi-category-grid {
          display: grid;
          grid-template-columns:
            repeat(5, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 24px;
        }

        .fi-page .fi-category {
          min-height: 160px;
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 9px;
          text-align: center;
          padding: 18px 8px;
          background: linear-gradient(
            145deg, #292319, #191610
          );
          transition:
            background 0.2s,
            border-color 0.2s;
        }

        .fi-page .fi-category:hover {
          background: #453820;
          border-color: #d5ad6b;
        }

        .fi-category-icon {
          font-size: 32px;
          color: #d5ad6b;
          line-height: 1.2;
        }

        .fi-category strong {
          font-size: 15px;
          overflow-wrap: anywhere;
        }

        .fi-category small {
          font-size: 11px;
        }

        .fi-page .fi-active {
          background: #d5ad6b;
          border-color: #d5ad6b;
          color: #19150f;
          font-weight: 700;
        }

        .fi-toolbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          margin: 16px 0;
        }

        .fi-search,
        .fi-page select {
          color: #f4eee1;
          background: #211d15;
          border: 1px solid #51442f;
          border-radius: 9px;
          padding: 13px 16px;
          outline: none;
          min-width: 0;
        }

        .fi-search {
          width: 100%;
          margin: 12px 0;
        }

        .fi-search:focus,
        .fi-page select:focus {
          border-color: #d5ad6b;
        }

        .fi-search::placeholder {
          color: #91836e;
        }

        .fi-grid {
          display: grid;
          grid-template-columns:
            repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .fi-page .fi-card {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          min-width: 0;
          padding: 0;
          text-align: left;
          overflow: hidden;
          background: #1e1a13;
          border: 1px solid #403829;
          border-radius: 12px;
        }

        .fi-page .fi-card:hover {
          border-color: #d5ad6b;
          background: #292319;
        }

        .fi-image {
          width: 100%;
          aspect-ratio: 1 / 1;
          background: #e9e5dc;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .fi-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 16px;
        }

        .fi-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px;
          text-align: center;
          background: radial-gradient(
            circle, #393122, #1a1711
          );
        }

        .fi-placeholder svg {
          max-height: 60%;
        }

        .fi-placeholder strong {
          color: #e8c78d;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .fi-placeholder small {
          font-size: 10px;
        }

        .fi-card-body {
          padding: 17px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }

        .fi-card-body h3 {
          color: #f1e5d0;
          font-size: 18px;
          overflow-wrap: anywhere;
        }

        .fi-card-body p {
          color: #b3a58d;
          font-size: 13px;
          line-height: 1.8;
        }

        .fi-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin: 6px 0;
        }

        .fi-tags span {
          padding: 5px 9px;
          background: #393020;
          color: #e3c38b;
          border-radius: 6px;
          font-size: 12px;
        }

        .fi-more {
          color: #d5ad6b;
          font-size: 12px;
          margin-top: auto;
          padding-top: 10px;
        }

        .fi-panel {
          padding: 26px;
          background: #1c1912;
          border: 1px solid #403829;
          border-radius: 12px;
          margin-bottom: 18px;
        }

        .fi-panel > h3 {
          color: #e9ca91;
          font-size: 21px;
          margin-bottom: 18px;
        }

        .fi-detail-top {
          display: grid;
          grid-template-columns:
            minmax(0, 1fr) minmax(0, 1fr);
          align-items: start;
          gap: 28px;
        }

        .fi-detail-top .fi-image {
          border-radius: 10px;
          max-height: 420px;
        }

        .fi-detail-text {
          display: flex;
          flex-direction: column;
          gap: 16px;
          min-width: 0;
        }

        .fi-detail-text h2 {
          font-size: 32px;
          color: #f4ead6;
          overflow-wrap: anywhere;
        }

        .fi-detail-text p {
          color: #c8bba4;
          font-size: 15px;
          line-height: 1.9;
        }

        .fi-spec-grid {
          display: grid;
          grid-template-columns:
            repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .fi-spec {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 18px;
          background: #292319;
          border: 1px solid #493d2a;
          border-radius: 9px;
          min-width: 0;
        }

        .fi-spec strong {
          color: #e8c78d;
          font-size: 17px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .fi-note {
          padding: 16px;
          margin: 16px 0 !important;
          border: 1px solid #51442f;
          background: #292319;
          border-radius: 9px;
          color: #d8c29b;
          font-size: 13px;
          line-height: 1.9;
        }

        .fi-sample-grid {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          gap: 14px;
          margin: 18px 0;
        }

        .fi-sample-grid img {
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: contain;
          background: #111;
          border-radius: 8px;
        }

        .fi-link-grid {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .fi-page .fi-link {
          display: block;
          padding: 18px;
          background: #292319;
          border: 1px solid #51442f;
          border-radius: 9px;
          color: #e8c78d;
        }

        .fi-page .fi-link:hover {
          background: #403321;
          border-color: #d5ad6b;
        }

        .fi-center {
          display: flex;
          justify-content: center;
          margin: 24px 0;
        }

        .fi-category-heading {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .fi-category-heading .fi-category-icon {
          font-size: 50px;
        }

        .fi-category-count {
          margin-top: 12px !important;
          color: #d5ad6b !important;
        }

        @media (max-width: 1200px) {
          .fi-category-grid {
            grid-template-columns:
              repeat(4, minmax(0, 1fr));
          }

          .fi-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 850px) {
          .fi-category-grid,
          .fi-grid,
          .fi-spec-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));
          }

          .fi-detail-top {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 500px) {
          .fi-hero,
          .fi-panel {
            padding: 16px;
          }

          .fi-hero h2 {
            font-size: 23px;
          }

          .fi-detail-text h2 {
            font-size: 25px;
          }

          .fi-card-body {
            padding: 12px;
          }

          .fi-card-body h3 {
            font-size: 15px;
          }

          .fi-link-grid {
            grid-template-columns: 1fr;
          }

          .fi-spec strong {
            font-size: 14px;
          }

          .fi-toolbar select {
            width: 100%;
          }

          .fi-category-heading {
            gap: 12px;
          }

          .fi-category-heading .fi-category-icon {
            font-size: 34px;
          }
        }
      `}</style>

      {selected ? (
        <>
          <div className="fi-toolbar">
            <button onClick={backToFilms}>
              ← {categoryTitle} 목록
            </button>

            <button onClick={backToCategories}>
              카테고리 목록
            </button>

            <small>{fullName(selected)}</small>
          </div>

          <FilmDetail
            key={fullName(selected)}
            film={selected}
            favorite={
              favorites.includes(fullName(selected))
            }
            onFavorite={() => toggleFavorite(selected)}
          />
        </>
      ) : category === null ? (
        <>
          <div className="fi-hero">
            <small>FILM COLLECTION</small>

            <h2>나만의 색감을 찾아보세요.</h2>

            <p>
              필름의 색감, 감도, 입자감과
              촬영 목적에 따라 다양한 필름을
              탐색할 수 있습니다.
            </p>
          </div>

          <div className="fi-toolbar">
            <h3>어떤 필름을 찾으시나요?</h3>
          </div>

          <div className="fi-category-grid">
            {categories.map(item => {
              const count = films.filter(film =>
                item.name === '전체' ||
                film.categories.includes(item.name)
              ).length

              return (
                <button
                  key={item.name}
                  className="fi-category"
                  onClick={() => openCategory(item.name)}
                >
                  <span className="fi-category-icon">
                    {item.icon}
                  </span>

                  <strong>{item.name}</strong>
                  <small>{item.desc}</small>

                  <small>{count}개 필름</small>
                </button>
              )
            })}
          </div>

          <div className="fi-toolbar">
            <button
              onClick={() => {
                openCategory('전체')
                setFavoriteOnly(true)
              }}
            >
              ★ 관심 필름 {favorites.length}개
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="fi-toolbar">
            <button onClick={backToCategories}>
              ← 카테고리 목록
            </button>

            <small>
              필름 소개 / {category}
            </small>
          </div>

          <div className="fi-hero">
            <small>FILM COLLECTION</small>

            <div className="fi-category-heading">
              <span className="fi-category-icon">
                {currentCategory?.icon}
              </span>

              <div>
                <h2>{categoryTitle}</h2>

                <p>{currentCategory?.desc}</p>
              </div>
            </div>

            <p className="fi-category-count">
              총 {categoryFilms.length}개 필름
            </p>
          </div>

          <div className="fi-panel">
            <h3>{categoryTitle} 검색 및 필터</h3>

            <input
              className="fi-search"
              value={query}
              onChange={event => {
                setQuery(event.target.value)
                setVisible(12)
              }}
              placeholder={`${categoryTitle} 모델명 검색...`}
            />

            <div className="fi-toolbar">
              <select
                value={brand}
                onChange={event => {
                  setBrand(event.target.value)
                  setVisible(12)
                }}
              >
                {brands.map(item => (
                  <option key={item} value={item}>
                    {item === '전체'
                      ? '전체 브랜드'
                      : item}
                  </option>
                ))}
              </select>

              <select
                value={format}
                onChange={event => {
                  setFormat(event.target.value)
                  setVisible(12)
                }}
              >
                {formats.map(item => (
                  <option key={item} value={item}>
                    {item === '전체'
                      ? '전체 필름 규격'
                      : item}
                  </option>
                ))}
              </select>

              <select
                value={iso}
                onChange={event => {
                  setIso(event.target.value)
                  setVisible(12)
                }}
              >
                <option value="전체">
                  전체 감도
                </option>

                <option value="low">
                  ISO / EI 100 이하
                </option>

                <option value="medium">
                  ISO / EI 100 초과~400 미만
                </option>

                <option value="400">
                  ISO / EI 400
                </option>

                <option value="high">
                  ISO / EI 400 초과
                </option>
              </select>

              <button
                className={
                  favoriteOnly ? 'fi-active' : ''
                }
                onClick={() => {
                  setFavoriteOnly(value => !value)
                  setVisible(12)
                }}
              >
                ★ 관심 필름
              </button>

              <button onClick={resetFilters}>
                필터 초기화
              </button>
            </div>
          </div>

          <div className="fi-toolbar">
            <h3>{categoryTitle} 목록</h3>

            <small>
              검색 결과 {filtered.length}개
            </small>
          </div>

          <div className="fi-grid">
            {filtered.slice(0, visible).map(film => (
              <FilmCard
                key={fullName(film)}
                film={film}
                onClick={() => openFilm(film)}
              />
            ))}
          </div>

          {!filtered.length && (
            <div className="fi-note">
              조건에 맞는 필름이 없습니다.
              검색어 또는 필터를 변경해 주세요.
            </div>
          )}

          {filtered.length > visible && (
            <div className="fi-center">
              <button
                onClick={() =>
                  setVisible(value => value + 12)
                }
              >
                필름 더 보기
                ({Math.min(visible, filtered.length)}
                /{filtered.length})
              </button>
            </div>
          )}
        </>
      )}

      <div className="fi-note">
        기본 필름 정보는 내장 데이터이며,
        제품 사진과 촬영 예시는
        {' '}
        <a
          href="https://commons.wikimedia.org/"
          target="_blank"
          rel="noreferrer"
        >
          Wikimedia Commons
        </a>
        {' '}
        공개 API를 통해 조회합니다.
        제품별 생산 및 판매 여부는 달라질 수
        있습니다. 실제 사용 전 필름 규격과
        제조사 사양을 확인하세요.
      </div>
    </section>
  )
}

export default FilmPage
