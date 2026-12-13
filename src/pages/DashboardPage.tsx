import type { PracticeRecord } from '../types'
import PracticePreview from '../components/PracticePreview'

import { useEffect, useRef, useState } from 'react'
import type { MenuId } from '../App'

type DashboardProps = {
  onMove: (menu: MenuId) => void
}

type Genre =
  | '풍경'
  | '건축'
  | '야경'
  | '스냅'
  | '자연'
  | '일출'
  | '바다'

type Location = {
  name: string
  wiki: string
  region: string
  genre: Genre
  tip: string
}

type Photo = Location & {
  image: string
  source: string
  author: string
  license: string
}

type WikiPage = {
  title: string
  pageimage?: string
  thumbnail?: { source: string }
  imageinfo?: Array<{
    descriptionurl?: string
    extmetadata?: Record<string, { value: string }>
  }>
}

type WikiResponse = {
  query?: {
    normalized?: Array<{ from: string; to: string }>
    redirects?: Array<{ from: string; to: string }>
    pages?: WikiPage[]
  }
}

const LAST_PHOTO_KEY = 'photoshoot-dashboard-last-photo'

// 국내 촬영 명소 목록
const locations: Location[] = [
  {
    name: '동대문디자인플라자',
    wiki: '동대문 디자인 플라자',
    region: '서울',
    genre: '건축',
    tip: '건축물의 곡선과 야간 조명을 활용해 촬영하세요.',
  },

  {
    name: '서울숲',
    wiki: '서울숲',
    region: '서울',
    genre: '자연',
    tip: '나무 사이로 들어오는 빛과 산책로를 활용하세요.',
  },
  {
    name: '경복궁',
    wiki: '경복궁',
    region: '서울',
    genre: '건축',
    tip: '궁궐의 대칭 구조와 처마의 곡선을 강조하세요.',
  },
  {
    name: '창덕궁',
    wiki: '창덕궁',
    region: '서울',
    genre: '건축',
    tip: '전통 건축과 정원의 자연스러운 조화를 담아보세요.',
  },
  {
    name: '덕수궁',
    wiki: '덕수궁',
    region: '서울',
    genre: '건축',
    tip: '전통 건축과 근대 건축의 대비를 활용하세요.',
  },
  {
    name: '남산서울타워',
    wiki: 'N서울타워',
    region: '서울',
    genre: '야경',
    tip: '도시의 불빛과 타워를 함께 배치해 보세요.',
  },
  {
    name: '광안리해수욕장',
    wiki: '광안리해수욕장',
    region: '부산',
    genre: '야경',
    tip: '광안대교와 바다에 반사되는 빛을 활용하세요.',
  },
  {
    name: '해운대해수욕장',
    wiki: '해운대해수욕장',
    region: '부산',
    genre: '바다',
    tip: '해변의 곡선과 도시 건물을 함께 담아보세요.',
  },
  {
    name: '감천문화마을',
    wiki: '감천문화마을',
    region: '부산',
    genre: '스냅',
    tip: '다양한 색상의 건물과 골목길을 활용하세요.',
  },
  {
    name: '태종대',
    wiki: '태종대',
    region: '부산',
    genre: '바다',
    tip: '해안 절벽과 수평선을 함께 구성하세요.',
  },
  {
    name: '해동용궁사',
    wiki: '해동용궁사',
    region: '부산',
    genre: '건축',
    tip: '사찰의 지붕과 바다가 함께 보이는 구도를 찾아보세요.',
  },
  {
    name: '성산일출봉',
    wiki: '성산 일출봉',
    region: '제주',
    genre: '일출',
    tip: '일출 방향과 화산 지형의 실루엣을 활용하세요.',
  },
  {
    name: '한라산',
    wiki: '한라산',
    region: '제주',
    genre: '풍경',
    tip: '가까운 풍경과 멀리 보이는 산을 함께 담으세요.',
  },
  {
    name: '정방폭포',
    wiki: '정방폭포',
    region: '제주',
    genre: '자연',
    tip: '셔터스피드를 조절해 물의 질감을 표현하세요.',
  },
  {
    name: '협재해수욕장',
    wiki: '협재해수욕장',
    region: '제주',
    genre: '바다',
    tip: '바다의 색상과 모래사장의 밝기를 활용하세요.',
  },
  {
    name: '경포해변',
    wiki: '경포해수욕장',
    region: '강원',
    genre: '일출',
    tip: '수평선을 맞추고 아침 하늘의 색 변화를 담아보세요.',
  },
  {
    name: '남이섬',
    wiki: '남이섬',
    region: '강원',
    genre: '자연',
    tip: '가로수길의 반복되는 선을 원근감 표현에 활용하세요.',
  },
  {
    name: '설악산',
    wiki: '설악산',
    region: '강원',
    genre: '풍경',
    tip: '산 능선의 겹침과 원근감을 표현해 보세요.',
  },
  {
    name: '오죽헌',
    wiki: '오죽헌',
    region: '강원',
    genre: '건축',
    tip: '전통 건축물과 주변 나무를 함께 구성하세요.',
  },
  {
    name: '수원화성',
    wiki: '수원 화성',
    region: '경기',
    genre: '건축',
    tip: '성곽의 곡선과 반복되는 구조를 활용하세요.',
  },
  {
    name: '전주한옥마을',
    wiki: '전주한옥마을',
    region: '전북',
    genre: '스냅',
    tip: '한옥 지붕과 골목의 깊이감을 표현해 보세요.',
  },
  {
    name: '광한루',
    wiki: '광한루',
    region: '전북',
    genre: '건축',
    tip: '누각과 연못에 비치는 반영을 활용하세요.',
  },
  {
    name: '불국사',
    wiki: '불국사',
    region: '경북',
    genre: '건축',
    tip: '석탑과 전통 건축의 균형을 고려하세요.',
  },
  {
    name: '첨성대',
    wiki: '첨성대',
    region: '경북',
    genre: '건축',
    tip: '첨성대 주변에 여백을 두고 하늘과 함께 담으세요.',
  },
  {
    name: '동궁과 월지',
    wiki: '경주 동궁과 월지',
    region: '경북',
    genre: '야경',
    tip: '조명이 켜진 건축물과 수면 반영을 활용하세요.',
  },
  {
    name: '안동 하회마을',
    wiki: '안동 하회마을',
    region: '경북',
    genre: '스냅',
    tip: '초가집과 기와집의 질감 차이를 표현하세요.',
  },
  {
    name: '호미곶',
    wiki: '호미곶',
    region: '경북',
    genre: '일출',
    tip: '조형물의 실루엣과 일출을 함께 구성하세요.',
  },
  {
    name: '순천만',
    wiki: '순천만',
    region: '전남',
    genre: '풍경',
    tip: '갈대밭과 습지의 곡선을 활용하세요.',
  },
  {
    name: '죽녹원',
    wiki: '죽녹원',
    region: '전남',
    genre: '자연',
    tip: '대나무의 수직선과 숲 사이로 들어오는 빛을 활용하세요.',
  },
  {
    name: '세종호수공원',
    wiki: '세종호수공원',
    region: '세종',
    genre: '풍경',
    tip: '호수의 반영과 하늘을 함께 담아보세요.',
  },
  {
    name: '한밭수목원',
    wiki: '한밭수목원',
    region: '대전',
    genre: '자연',
    tip: '계절별 꽃과 나무의 색상 대비를 활용하세요.',
  },
]

// 촬영 유형별 학습 가이드

const guides: Record<Genre, {
  aperture: string
  shutter: string
  iso: string
  lens: string
  time: string
  composition: string
  method: string
}> = {
  풍경: {
    aperture: 'F8 ~ F11',
    shutter: '1/125초부터',
    iso: '100 ~ 200',
    lens: '16 ~ 35mm',
    time: '일출 직후 또는 일몰 전',
    composition: '삼분할 구도와 전경·중경·배경을 활용하세요.',
    method: '조리개를 조여 넓은 범위에 초점을 맞추고 하늘의 밝은 부분이 과다 노출되지 않도록 조절하세요.',
  },
  건축: {
    aperture: 'F5.6 ~ F11',
    shutter: '1/125초부터',
    iso: '100 ~ 400',
    lens: '16 ~ 35mm',
    time: '오전 또는 늦은 오후',
    composition: '대칭 구도와 수직·수평선을 활용하세요.',
    method: '카메라가 지나치게 위쪽으로 기울어지지 않도록 하고 건축물의 전체 형태와 세부 장식을 함께 연습하세요.',
  },
  야경: {
    aperture: 'F5.6 ~ F8',
    shutter: '1 ~ 10초',
    iso: '100 ~ 400',
    lens: '24 ~ 70mm',
    time: '일몰 직후 블루아워',
    composition: '조명과 반영, 도시의 선을 활용하세요.',
    method: '삼각대를 사용할 수 있는 장소에서 카메라를 안정시키고 밝은 조명이 하얗게 날아가지 않도록 노출을 조절하세요.',
  },
  스냅: {
    aperture: 'F2.8 ~ F5.6',
    shutter: '1/250초 이상',
    iso: '100 ~ 800',
    lens: '35 ~ 50mm',
    time: '오전 또는 오후',
    composition: '골목길, 반복되는 형태와 색상을 활용하세요.',
    method: '주제를 먼저 정하고 주변의 불필요한 요소를 줄이세요. 인물을 촬영할 때는 사생활과 촬영 동의를 존중하세요.',
  },
  자연: {
    aperture: 'F4 ~ F8',
    shutter: '1/250초부터',
    iso: '100 ~ 400',
    lens: '35 ~ 85mm',
    time: '아침 또는 흐린 날',
    composition: '나뭇잎이나 꽃을 전경에 배치해 깊이감을 만드세요.',
    method: '피사체와 배경 사이의 거리를 확보하고 빛이 들어오는 방향에 따라 카메라의 위치를 조절하세요.',
  },
  일출: {
    aperture: 'F8 ~ F11',
    shutter: '1/60초부터',
    iso: '100 ~ 200',
    lens: '24 ~ 70mm',
    time: '일출 전후',
    composition: '실루엣과 수평선을 삼분할 구도로 배치하세요.',
    method: '하늘의 색이 유지되도록 노출을 조절하세요. 광학 뷰파인더로 태양을 직접 바라보지 마세요.',
  },
  바다: {
    aperture: 'F8 ~ F11',
    shutter: '1/500초부터',
    iso: '100 ~ 400',
    lens: '16 ~ 35mm',
    time: '맑은 오전 또는 일몰 무렵',
    composition: '수평선을 맞추고 해안선의 방향을 활용하세요.',
    method: '빠른 셔터로 파도의 움직임을 표현하세요. 안전한 산책로와 전망 구역에서 촬영하세요.',
  },
}

// 사진 순서 무작위 변경

function shuffle<T>(items: T[]): T[] {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = result[i]
    result[i] = result[j]
    result[j] = temp
  }

  return result
}

function plainText(value = '') {
  const doc = new DOMParser().parseFromString(
    value,
    'text/html'
  )

  return doc.body.textContent?.trim() || ''
}

// 위키백과 국내 명소 사진 불러오기

async function loadKoreanPhotos(
  signal: AbortSignal
): Promise<Photo[]> {
  const params = new URLSearchParams({
    action: 'query',
    titles: locations.map((item) => item.wiki).join('|'),
    prop: 'pageimages',
    piprop: 'thumbnail|name',
    pithumbsize: '1600',
    pilicense: 'free',
    pilimit: '50',
    redirects: '1',
    format: 'json',
    formatversion: '2',
    origin: '*',
  })

  const response = await fetch(
    `https://ko.wikipedia.org/w/api.php?${params}`,
    { signal }
  )

  if (!response.ok) {
    throw new Error('사진 목록을 불러오지 못했습니다.')
  }

  const data: WikiResponse = await response.json()

  const aliases = new Map<string, string>()

  for (const entry of [
    ...(data.query?.normalized || []),
    ...(data.query?.redirects || []),
  ]) {
    aliases.set(entry.from, entry.to)
  }

  const pages = new Map(
    (data.query?.pages || []).map((page) => [
      page.title,
      page,
    ])
  )

  function resolveTitle(title: string) {
    const visited = new Set<string>()

    while (aliases.has(title) && !visited.has(title)) {
      visited.add(title)
      title = aliases.get(title) || title
    }

    return title
  }

  const candidates = locations.flatMap((location) => {
    const page = pages.get(
      resolveTitle(location.wiki)
    )

    if (!page?.thumbnail?.source || !page.pageimage) {
      return []
    }

    if (!/\.(jpe?g|png|webp)$/i.test(page.pageimage)) {
      return []
    }

    return [{
      location,
      image: page.thumbnail.source,
      filename: `File:${page.pageimage}`,
    }]
  })

  if (!candidates.length) return []

  // 이미지 저작자 및 라이선스 정보 조회

  const commonsParams = new URLSearchParams({
    action: 'query',
    titles: [...new Set(
      candidates.map((item) => item.filename)
    )].join('|'),
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiextmetadatafilter:
      'Artist|LicenseShortName|Attribution',
    format: 'json',
    formatversion: '2',
    origin: '*',
  })

  const commonsResponse = await fetch(
    `https://commons.wikimedia.org/w/api.php?${commonsParams}`,
    { signal }
  )

  if (!commonsResponse.ok) {
    throw new Error('사진 출처를 불러오지 못했습니다.')
  }

  const commonsData: WikiResponse =
    await commonsResponse.json()

  const normalizeFile = (title: string) =>
    title.replace(/_/g, ' ').trim()

  const imagePages = new Map(
    (commonsData.query?.pages || []).map((page) => [
      normalizeFile(page.title),
      page,
    ])
  )

  return candidates.flatMap((item) => {
    const file = imagePages.get(
      normalizeFile(item.filename)
    )

    const info = file?.imageinfo?.[0]
    const metadata = info?.extmetadata

    const license = plainText(
      metadata?.LicenseShortName?.value
    )

    if (!info?.descriptionurl || !license) {
      return []
    }

    return [{
      ...item.location,
      image: item.image,
      source: info.descriptionurl,
      author: plainText(
        metadata?.Attribution?.value ||
        metadata?.Artist?.value ||
        '원본 사진 출처 참고'
      ),
      license,
    }]
  })
}

// 기존 대시보드 하단 데이터

const spots = [
  {
    name: '서울숲',
    meta: '자연 · 서울 성동구',
  },
  {
    name: '동대문디자인플라자',
    meta: '건축 · 야경 · 서울 중구',
  },
  {
    name: '경복궁',
    meta: '문화 · 서울 종로구',
  },
  {
    name: '창덕궁',
    meta: '전통 건축 · 서울 종로구',
  },
  {
    name: '덕수궁',
    meta: '건축 · 서울 중구',
  },
  {
    name: '남산서울타워',
    meta: '풍경 · 야경 · 서울 용산구',
  },
]



function DashboardPage({
  onMove,
  records = [],
}: DashboardProps & {
  records?: PracticeRecord[]
}) {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [slideIndex, setSlideIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  const dialogRef = useRef<HTMLDialogElement>(null)

  const currentPhoto = photos[slideIndex]

  const guide = currentPhoto
    ? guides[currentPhoto.genre]
    : undefined

  // 대시보드에 다시 들어올 때마다 사진 재배치

  useEffect(() => {
    const controller = new AbortController()

    async function initialize() {
      setLoading(true)
      setError('')

      try {
        const result = await loadKoreanPhotos(
          controller.signal
        )

        if (controller.signal.aborted) return

        if (!result.length) {
          throw new Error(
            '표시할 수 있는 국내 명소 사진이 없습니다.'
          )
        }

        const mixed = shuffle(result)

        let lastPhoto = ''

        try {
          lastPhoto =
            localStorage.getItem(LAST_PHOTO_KEY) || ''
        } catch {
          // 저장 기능을 사용할 수 없는 경우 무시
        }

        // 직전에 본 사진과 첫 사진이 겹치지 않도록 처리

        if (
          mixed.length > 1 &&
          mixed[0].name === lastPhoto
        ) {
          const first = mixed.shift()

          if (first) mixed.push(first)
        }

        setPhotos(mixed)
        setSlideIndex(0)
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : '사진 불러오기 실패'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void initialize()

    return () => controller.abort()
  }, [retry])

  useEffect(() => {
    if (!currentPhoto) return

    try {
      localStorage.setItem(
        LAST_PHOTO_KEY,
        currentPhoto.name
      )
    } catch {
      // 브라우저 저장 기능 오류 무시
    }
  }, [currentPhoto])

  function nextSlide() {
    if (!photos.length) return

    setSlideIndex((index) =>
      (index + 1) % photos.length
    )
  }

  function prevSlide() {
    if (!photos.length) return

    setSlideIndex((index) =>
      (index - 1 + photos.length) % photos.length
    )
  }

  function removeFailedPhoto(name: string) {
    setPhotos((items) =>
      items.filter((photo) => photo.name !== name)
    )

    setSlideIndex(0)
  }

  function openGuide() {
    if (currentPhoto) {
      dialogRef.current?.showModal()
    }
  }

  function closeGuide() {
    dialogRef.current?.close()
  }

  return (
    <section className="dashboard-page">
      <style>{`
        .dashboard-page .hero-photo {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: #17140f !important;
        }

        .dashboard-page .dash-photo-button {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          padding: 0;
          margin: 0;
          border: 0;
          border-radius: 0;
          background: transparent;
          cursor: pointer;
        }

        .dash-photo-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          animation: dashPhotoFade .4s ease;
        }

        @keyframes dashPhotoFade {
          from { opacity: .35; }
          to { opacity: 1; }
        }

        .dash-photo-overlay {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          background: linear-gradient(
            0deg,
            rgba(0,0,0,.8),
            rgba(0,0,0,.08) 80%
          );
        }

        .dashboard-page .hero-copy {
          z-index: 2;
          bottom: 38px;
          max-width: 75%;
          pointer-events: none;
        }

        .dashboard-page .hero-copy h2 {
          color: #fff7e6;
        }

        .dash-guide-label {
          display: inline-block;
          margin-top: 10px;
          padding: 6px 11px;
          color: #f0d39c;
          border: 1px solid rgba(220,190,130,.7);
          border-radius: 20px;
          background: rgba(0,0,0,.4);
          font-size: 11px;
        }

        .dashboard-page .hero-arrow {
          position: absolute;
          z-index: 5;
          top: 50%;
          transform: translateY(-50%);
          width: 34px;
          height: 34px;
          padding: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          background: rgba(0,0,0,.45);
          color: #fff;
          border: 1px solid rgba(255,255,255,.4);
          border-radius: 50%;
          font-size: 23px;
          cursor: pointer;
        }

        .dashboard-page .hero-arrow:hover {
          background: rgba(0,0,0,.8);
        }

        .dashboard-page .hero-arrow:disabled {
          opacity: .3;
          cursor: default;
        }

        .dash-photo-credit {
          position: absolute;
          right: 12px;
          bottom: 10px;
          z-index: 5;
          font-size: 10px;
          color: #e9ddc2;
          text-decoration: none;
          max-width: 85%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          background: rgba(0,0,0,.45);
          padding: 4px 7px;
          border-radius: 5px;
        }

        .dash-photo-credit:hover {
          text-decoration: underline;
        }

        .dash-photo-status {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 12px;
          padding: 20px;
          color: #d4ba88;
          text-align: center;
          font-size: 13px;
        }

        .dash-retry {
          padding: 10px 16px;
          border: 1px solid #80683f;
          border-radius: 7px;
          background: #302719;
          color: #e8c98e;
        }

        /* 촬영 가이드 팝업 */

        .dash-guide-dialog {
          width: min(760px, 92vw);
          max-height: 88dvh;
          padding: 0;
          overflow: auto;
          background: #1c1912;
          border: 1px solid #80683f;
          border-radius: 14px;
          color: #f4ecdb;
          box-sizing: border-box;
          box-shadow: 0 20px 80px rgba(0,0,0,.65);
        }

        .dash-guide-dialog::backdrop {
          background: rgba(0,0,0,.8);
          backdrop-filter: blur(4px);
        }

        .dash-guide-top {
          position: relative;
        }

        .dash-guide-photo {
          width: 100%;
          height: 260px;
          display: block;
          object-fit: cover;
        }

        .dash-guide-dialog .dash-close {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 36px;
          height: 36px;
          min-width: 36px;
          padding: 0;
          border: 1px solid rgba(255,255,255,.5);
          border-radius: 50%;
          background: rgba(0,0,0,.7);
          color: #fff;
          font-size: 22px;
          cursor: pointer;
        }

        .dash-guide-content {
          padding: 26px;
        }

        .dash-guide-eyebrow {
          font-size: 10px;
          letter-spacing: 2px;
          color: #c9a86a;
        }

        .dash-guide-content h2 {
          color: #f4ecdb;
          margin: 12px 0;
          font-size: 26px;
        }

        .dash-guide-content h3 {
          color: #e8c98e;
          font-size: 16px;
          margin: 22px 0 12px;
        }

        .dash-guide-content p {
          color: #c3b59d;
          font-size: 13px;
          line-height: 1.9;
        }

        .dash-guide-settings {
          display: grid;
          grid-template-columns: repeat(2, minmax(0,1fr));
          gap: 10px;
        }

        .dash-guide-setting {
          padding: 15px;
          border: 1px solid #514633;
          border-radius: 8px;
          background: #292318;
        }

        .dash-guide-setting small {
          display: block;
          color: #a99a7d;
          font-size: 11px;
          margin-bottom: 8px;
        }

        .dash-guide-setting strong {
          color: #e9cd95;
          font-size: 17px;
        }

        .dash-guide-tip {
          border: 1px solid #514633;
          border-radius: 8px;
          background: #252117;
          padding: 16px;
          margin-top: 12px;
        }

        .dash-guide-actions {
          display: flex;
          gap: 10px;
          margin-top: 24px;
          flex-wrap: wrap;
        }

        .dash-guide-actions button {
          flex: 1;
          min-width: 130px;
          padding: 13px;
          border: 1px solid #80683f;
          border-radius: 8px;
          background: #c8a66b;
          color: #17140f;
          font-weight: 700;
          cursor: pointer;
        }

        .dash-guide-actions button:last-child {
          background: #292318;
          color: #e8c98e;
        }

        .dash-guide-source {
          display: block;
          margin-top: 15px;
          font-size: 11px;
          color: #b7a27d;
          overflow-wrap: anywhere;
        }

        .dash-spot-icon {
          width: 55px;
          height: 55px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: #30291b;
          border: 1px solid #655334;
          border-radius: 8px;
          color: #d5ad6b;
          font-size: 22px;
        }

        @media (max-width: 550px) {
          .dash-guide-photo {
            height: 180px;
          }

          .dash-guide-content {
            padding: 16px;
          }

          .dash-guide-setting strong {
            font-size: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dash-photo-image {
            animation: none;
          }
        }
          .dashboard-page .spot-row > img,
.dashboard-page .spot-row > .dash-spot-icon {
  width: 76px !important;
  min-width: 76px !important;
  max-width: 76px !important;
  height: 62px !important;
  flex: 0 0 76px !important;
  object-fit: cover;
  border-radius: 6px;
  margin: 0;
}
      `}</style>

      <div className="hero-row">
        <article className="hero-photo">

          {currentPhoto && !loading ? (
            <>
              <button
                type="button"
                className="dash-photo-button"
                aria-label={`${currentPhoto.name} 촬영 방법 보기`}
                onClick={openGuide}
              >
                <img
                  key={currentPhoto.image}
                  className="dash-photo-image"
                  src={currentPhoto.image}
                  alt={currentPhoto.name}
                  onError={() =>
                    removeFailedPhoto(currentPhoto.name)
                  }
                />
              </button>

              <div className="dash-photo-overlay" />

              <div className="hero-copy">
                <span>
                  오늘의 촬영 연습 · {currentPhoto.region}
                </span>

                <h2>{currentPhoto.name}</h2>

                <p>{currentPhoto.tip}</p>

                <span className="dash-guide-label">
                  사진을 클릭하여 촬영 방법 배우기
                </span>
              </div>

              <button
                type="button"
                className="hero-arrow left"
                onClick={prevSlide}
                disabled={photos.length < 2}
                aria-label="이전 사진"
              >
                ‹
              </button>

              <button
                type="button"
                className="hero-arrow right"
                onClick={nextSlide}
                disabled={photos.length < 2}
                aria-label="다음 사진"
              >
                ›
              </button>

              <a
                className="dash-photo-credit"
                href={currentPhoto.source}
                target="_blank"
                rel="noreferrer"
              >
                {currentPhoto.author}
                {' · '}
                {currentPhoto.license}
              </a>
            </>
          ) : (
            <div className="dash-photo-status">
              {loading ? (
                <p>국내 촬영 명소 사진을 불러오는 중...</p>
              ) : (
                <>
                  <p>
                    {error || '사진을 표시하지 못했습니다.'}
                  </p>

                  <button
                    type="button"
                    className="dash-retry"
                    onClick={() =>
                      setRetry((value) => value + 1)
                    }
                  >
                    다시 불러오기
                  </button>
                </>
              )}
            </div>
          )}
        </article>

        <article className="weather-card">
          <p>오늘의 촬영 날씨</p>

          <h2>서울특별시</h2>

          <div className="weather-main">
            <span>☀</span>
            <strong>촬영 적합 · 22°C</strong>
          </div>

          <div className="weather-metrics">
            <span>구름 18%</span>
            <span>습도 48%</span>
            <span>풍속 2.9m/s</span>
          </div>

          <button
            className="gold-button"
            onClick={() => onMove('shoot')}
          >
            촬영 시작 <span>→</span>
          </button>
        </article>
      </div>

      {/* 사진 클릭 시 표시되는 촬영 가이드 */}

      <dialog
        ref={dialogRef}
        className="dash-guide-dialog"
        aria-label="촬영 방법 가이드"
      >
        {currentPhoto && guide && (
          <>
            <div className="dash-guide-top">
              <img
                className="dash-guide-photo"
                src={currentPhoto.image}
                alt={currentPhoto.name}
              />

              <button
                type="button"
                className="dash-close"
                onClick={closeGuide}
                aria-label="촬영 가이드 닫기"
              >
                ×
              </button>
            </div>

            <div className="dash-guide-content">
              <span className="dash-guide-eyebrow">
                PHOTOGRAPHY GUIDE
              </span>

              <h2>{currentPhoto.name} 촬영 가이드</h2>

              <p>
                {currentPhoto.region}
                {' · '}
                {currentPhoto.genre} 촬영
              </p>

              <h3>추천 카메라 설정</h3>

              <div className="dash-guide-settings">
                <div className="dash-guide-setting">
                  <small>조리개</small>
                  <strong>{guide.aperture}</strong>
                </div>

                <div className="dash-guide-setting">
                  <small>셔터스피드</small>
                  <strong>{guide.shutter}</strong>
                </div>

                <div className="dash-guide-setting">
                  <small>ISO 감도</small>
                  <strong>{guide.iso}</strong>
                </div>

                <div className="dash-guide-setting">
                  <small>추천 초점거리 · 풀프레임 환산</small>
                  <strong>{guide.lens}</strong>
                </div>
              </div>

              <h3>추천 촬영 시간</h3>
              <p>{guide.time}</p>

              <h3>구도 잡는 방법</h3>
              <p>{guide.composition}</p>

              <h3>촬영하는 방법</h3>
              <p>{guide.method}</p>

              <div className="dash-guide-tip">
                <h3 style={{ marginTop: 0 }}>
                  장소별 촬영 팁
                </h3>

                <p>{currentPhoto.tip}</p>
              </div>

              <p style={{ marginTop: 14 }}>
                위 설정은 촬영 연습을 위한 권장 시작값입니다.
                실제 사진의 EXIF 정보가 아니며,
                현장 밝기와 카메라 기종에 따라 조절하세요.
              </p>

              <a
                className="dash-guide-source"
                href={currentPhoto.source}
                target="_blank"
                rel="noreferrer"
              >
                사진 출처: {currentPhoto.author}
                {' · '}
                {currentPhoto.license}
                {' · Wikimedia Commons'}
              </a>

              <div className="dash-guide-actions">
                <button
                  type="button"
                  onClick={() => {
                    closeGuide()
                    onMove('practice')
                  }}
                >
                  가상 촬영 연습하기
                </button>

                <button
                  type="button"
                  onClick={closeGuide}
                >
                  닫기
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>

      {/* 기존 대시보드 하단 */}

      <div className="dashboard-grid">
        <article className="dashboard-panel">
          <div className="panel-heading">
            <h3>근처 촬영 명소</h3>

            <button onClick={() => onMove('spots')}>
              더보기
            </button>
          </div>

          <div className="compact-list">
            {spots.map((spot) => {
              const photo = photos.find(
                (item) => item.name === spot.name
              )

              return (
                <button
                  className="spot-row"
                  key={spot.name}
                  onClick={() => onMove('spots')}
                >
                  {photo ? (
                    <img src={photo.image} alt="" />
                  ) : (
                    <span className="dash-spot-icon">⌖</span>
                  )}

                  <span>
                    <strong>{spot.name}</strong>
                    <small>⌖ {spot.meta}</small>
                  </span>

                  <b>♡</b>
                </button>
              )
            })}
          </div>
        </article>

        
        <DashboardExtras
          onMove={onMove}
          records={records}
        />
      </div>
    </section>
  )
}

const dashboardCities = [
  { name: '서울', lat: 37.5665, lon: 126.9780 },
  { name: '부산', lat: 35.1796, lon: 129.0756 },
  { name: '대구', lat: 35.8714, lon: 128.6014 },
  { name: '인천', lat: 37.4563, lon: 126.7052 },
  { name: '광주', lat: 35.1595, lon: 126.8526 },
  { name: '대전', lat: 36.3504, lon: 127.3845 },
  { name: '울산', lat: 35.5384, lon: 129.3114 },
  { name: '세종', lat: 36.4800, lon: 127.2890 },
  { name: '수원', lat: 37.2636, lon: 127.0286 },
  { name: '춘천', lat: 37.8813, lon: 127.7298 },
  { name: '강릉', lat: 37.7519, lon: 128.8761 },
  { name: '청주', lat: 36.6424, lon: 127.4890 },
  { name: '천안', lat: 36.8151, lon: 127.1139 },
  { name: '전주', lat: 35.8242, lon: 127.1480 },
  { name: '여수', lat: 34.7604, lon: 127.6622 },
  { name: '경주', lat: 35.8562, lon: 129.2247 },
  { name: '창원', lat: 35.2280, lon: 128.6810 },
  { name: '제주', lat: 33.4996, lon: 126.5312 },
]

type DashboardForecast = {
  time: string[]
  weather_code: number[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  precipitation_probability_max: (number | null)[]
  sunrise: string[]
  sunset: string[]
}

function dashboardWeatherInfo(code: number) {
  if (code <= 1) {
    return {
      icon: '☀',
      name: '맑음',
      genre: '풍경 · 자연 촬영',
      tip: '자연광과 하늘의 색감을 활용하세요.',
      settings: 'F8 · ISO 100',
      indoor: false,
    }
  }

  if (code === 2) {
    return {
      icon: '⛅',
      name: '구름 조금',
      genre: '여행 · 풍경 촬영',
      tip: '구름과 햇빛의 조화를 담아보세요.',
      settings: 'F5.6 · ISO 100',
      indoor: false,
    }
  }

  if (code === 3) {
    return {
      icon: '☁',
      name: '흐림',
      genre: '인물 · 감성 스냅',
      tip: '부드러운 확산광을 활용하세요.',
      settings: 'F2.8 · ISO 400',
      indoor: false,
    }
  }

  if (code === 45 || code === 48) {
    return {
      icon: '🌫',
      name: '안개',
      genre: '실내 · 정물 촬영',
      tip: '시야가 좋지 않으면 실내 촬영을 추천합니다.',
      settings: 'F4 · ISO 400',
      indoor: true,
    }
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return {
      icon: '❄',
      name: '눈',
      genre: '실내 · 창가 풍경',
      tip: '따뜻한 실내에서 겨울 풍경을 담아보세요.',
      settings: 'F5.6 · ISO 200',
      indoor: true,
    }
  }

  return {
    icon: code >= 95 ? '⛈' : '🌧',
    name: code >= 95 ? '뇌우' : '비',
    genre: '실내 · 정물 촬영',
    tip: '야외보다 실내 촬영을 추천합니다.',
    settings: 'F2.8 · ISO 800',
    indoor: true,
  }
}

function dashboardTime(value?: string) {
  return value?.split('T')[1]?.slice(0, 5) || '--:--'
}

function DashboardExtras({
  onMove,
  records,
}: {
  onMove: (menu: MenuId) => void
  records: PracticeRecord[]
}) {
  const [cityName, setCityName] = useState('세종')
  const [day, setDay] = useState(0)

  const [forecast, setForecast] =
    useState<DashboardForecast | null>(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  const city =
    dashboardCities.find(
      item => item.name === cityName
    ) || dashboardCities[7]

  // 실제 최근 촬영 기록에서 최신 3장 가져오기

  const recentPhotos = [...records]
  .sort((a, b) =>
    (Date.parse(b.capturedAt) || 0) -
    (Date.parse(a.capturedAt) || 0)
  )
  .slice(0, 6)
  // 실제 날씨 정보 가져오기

  useEffect(() => {
    const controller = new AbortController()

    async function loadWeather() {
      setLoading(true)
      setError('')
      setForecast(null)

      try {
        const params = new URLSearchParams({
          latitude: String(city.lat),
          longitude: String(city.lon),
          daily: [
            'weather_code',
            'temperature_2m_max',
            'temperature_2m_min',
            'precipitation_probability_max',
            'sunrise',
            'sunset',
          ].join(','),
          timezone: 'Asia/Seoul',
          forecast_days: '3',
        })

        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?${params}`,
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error('날씨 API 연결 실패')
        }

        const data = await response.json()

        if (
          !data.daily ||
          !Array.isArray(data.daily.weather_code) ||
          data.daily.weather_code.length < 3
        ) {
          throw new Error('날씨 정보 부족')
        }

        if (!controller.signal.aborted) {
          setForecast(data.daily)
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('날씨 정보를 불러오지 못했습니다.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void loadWeather()

    return () => controller.abort()
  }, [city, retry])

  const info = forecast
    ? dashboardWeatherInfo(forecast.weather_code[day])
    : null

  const rain =
    forecast?.precipitation_probability_max[day]

  const indoor =
    info?.indoor ||
    (typeof rain === 'number' && rain >= 60)

  return (
    <>
      <style>{`
        .dashboard-page .dx-panel {
          height: auto !important;
          min-height: 340px;
          min-width: 0;
          padding: 18px;
          border: 1px solid #403829;
          border-radius: 12px;
          background: #191710;
          box-sizing: border-box;
        }

        .dx-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 16px;
        }

        .dx-heading h3 {
          color: #ead5ad;
          margin: 0;
          font-size: 14px;
        }

        .dx-panel button {
          cursor: pointer;
          font-family: inherit;
        }

        .dx-panel .dx-more {
          border: 0;
          background: transparent;
          color: #b7aa91;
          font-size: 11px;
          white-space: nowrap;
        }

        .dx-city {
          width: 100%;
          min-width: 0;
          height: 36px;
          padding: 6px 10px;
          border: 1px solid #514633;
          border-radius: 7px;
          background: #252117;
          color: #e6d5b4;
          font-size: 12px;
          box-sizing: border-box;
          color-scheme: dark;
        }

        .dx-tabs {
          display: flex;
          gap: 4px;
          padding: 4px;
          margin: 12px 0;
          border-radius: 24px;
          background: #292419;
        }

        .dx-panel .dx-tabs button {
          flex: 1;
          min-width: 0;
          height: 32px;
          padding: 0;
          border: 0;
          border-radius: 20px;
          background: transparent;
          color: #b7aa91;
          font-size: 12px;
        }

        .dx-panel .dx-tabs button.dx-active {
          background: #d7aa62;
          color: #17140f;
          font-weight: 700;
        }

        .dx-weather {
          padding: 15px;
          border: 1px solid #514633;
          border-radius: 10px;
          background: linear-gradient(
            145deg, #302719, #1d1a13
          );
        }

        .dx-weather-main {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .dx-weather-icon {
          color: #e8c98e;
          font-size: 42px;
        }

        .dx-temperature {
          color: #f1d6a1;
          font-size: 26px;
          font-weight: 700;
        }

        .dx-muted {
          color: #b7aa91;
          font-size: 11px;
          line-height: 1.7;
        }

        .dx-metrics {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          gap: 8px;
          margin-top: 15px;
        }

        .dx-metric {
          min-width: 0;
          padding: 10px;
          border: 1px solid #493d2b;
          border-radius: 7px;
          background: rgba(0,0,0,.18);
        }

        .dx-metric small {
          color: #b7aa91;
          font-size: 10px;
        }

        .dx-metric strong {
          display: block;
          margin-top: 6px;
          color: #ead4ad;
          font-size: 14px;
        }

        .dx-recommend {
          padding: 14px;
          margin-top: 12px;
          background: #252117;
          border: 1px solid #514633;
          border-radius: 8px;
        }

        .dx-recommend strong {
          display: block;
          margin: 7px 0;
          color: #ead4ad;
          font-size: 14px;
        }

        .dx-recommend p {
          margin: 5px 0;
          color: #b7aa91;
          font-size: 11px;
          line-height: 1.7;
        }

        .dx-panel button.dx-primary {
          display: block;
          width: 100%;
          height: 38px;
          margin-top: 12px;
          padding: 0 8px;
          border: 0;
          border-radius: 7px;
          background: #c8a66b;
          color: #17140f;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .dx-panel button.dx-primary:hover {
          background: #e0bf86;
        }

        .dx-record-list {
          display: grid;
          gap: 10px;
        }

        .dx-record {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          padding: 8px;
          border: 1px solid #403829;
          border-radius: 8px;
          background: #252117;
        }

        .dx-record:hover {
          border-color: #967b4b;
        }

        .dx-preview {
          position: relative;
          flex: 0 0 90px;
          width: 90px;
          height: 80px;
          overflow: hidden;
          border-radius: 6px;
          background: #17140f;
          pointer-events: none;
        }

        .dx-preview-inner {
          width: 180px;
          height: 160px;
          transform: scale(.5);
          transform-origin: top left;
        }

        .dx-record-info {
          flex: 1;
          min-width: 0;
        }

        .dx-record-info strong {
          display: block;
          color: #f4ecdb;
          font-size: 13px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .dx-record-info small {
          display: block;
          margin-top: 6px;
          color: #b7aa91;
          font-size: 10px;
        }

        .dx-panel button.dx-record-link {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          padding: 0;
          border: 0;
          border-radius: 8px;
          background: transparent;
        }

        .dx-latest {
          display: inline-block;
          margin-bottom: 7px;
          color: #d7b578;
          font-size: 9px;
          letter-spacing: 1px;
        }

        .dx-empty {
          text-align: center;
          padding: 30px 12px;
          border: 1px dashed #514633;
          border-radius: 8px;
          color: #b7aa91;
          font-size: 12px;
          line-height: 1.8;
        }

        .dx-empty-icon {
          display: block;
          color: #c8a66b;
          font-size: 38px;
          margin-bottom: 12px;
        }

        .dx-summary {
          color: #b7aa91;
          font-size: 11px;
          margin-top: 14px;
          line-height: 1.7;
        }
      `}</style>

      {/* 날씨 기반 촬영 추천 */}

      <article className="dashboard-panel dx-panel">
        <div className="dx-heading">
          <h3>날씨 기반 촬영 추천</h3>

          <button
            className="dx-more"
            onClick={() => onMove('weather')}
          >
            더보기 →
          </button>
        </div>

        <select
          className="dx-city"
          aria-label="날씨 지역 선택"
          value={cityName}
          onChange={event => {
            setCityName(event.target.value)
            setDay(0)
            setLoading(true)
          }}
        >
          {dashboardCities.map(item => (
            <option
              key={item.name}
              value={item.name}
            >
              {item.name}
            </option>
          ))}
        </select>

        <div className="dx-tabs">
          {['오늘', '내일', '모레'].map(
            (name, index) => (
              <button
                key={name}
                className={
                  day === index ? 'dx-active' : ''
                }
                onClick={() => setDay(index)}
              >
                {name}
              </button>
            )
          )}
        </div>

        {loading ? (
          <div className="dx-empty">
            날씨 정보를 불러오는 중...
          </div>
        ) : error ? (
          <div className="dx-empty">
            {error}

            <button
              className="dx-primary"
              onClick={() =>
                setRetry(value => value + 1)
              }
            >
              다시 불러오기
            </button>
          </div>
        ) : forecast && info ? (
          <>
            <div className="dx-weather">
              <div className="dx-weather-main">
                <span className="dx-weather-icon">
                  {info.icon}
                </span>

                <div>
                  <div className="dx-temperature">
                    {forecast.temperature_2m_max[day]}°
                    {' / '}
                    {forecast.temperature_2m_min[day]}°
                  </div>

                  <div className="dx-muted">
                    {info.name} · 최고 / 최저 기온
                  </div>
                </div>
              </div>

              <div className="dx-metrics">
                <div className="dx-metric">
                  <small>강수 확률</small>
                  <strong>
                    {typeof rain === 'number'
                      ? `${rain}%`
                      : '--'}
                  </strong>
                </div>

                <div className="dx-metric">
                  <small>일몰 시간</small>
                  <strong>
                    {dashboardTime(
                      forecast.sunset[day]
                    )}
                  </strong>
                </div>

                <div className="dx-metric">
                  <small>일출 시간</small>
                  <strong>
                    {dashboardTime(
                      forecast.sunrise[day]
                    )}
                  </strong>
                </div>

                <div className="dx-metric">
                  <small>촬영 환경</small>
                  <strong>
                    {indoor ? '실내 추천' : '야외 후보'}
                  </strong>
                </div>
              </div>
            </div>

            <div className="dx-recommend">
              <small className="dx-muted">
                RECOMMENDED SHOOTING
              </small>

              <strong>
                {indoor
                  ? '실내 · 정물 촬영'
                  : info.genre}
              </strong>

              <p>
                {indoor
                  ? '날씨를 고려해 실내 촬영을 추천합니다.'
                  : info.tip}
              </p>

              <p>
                추천 시작값: {
                  indoor
                    ? 'F2.8 · ISO 800'
                    : info.settings
                }
              </p>
            </div>
          </>
        ) : null}

        <button
          className="dx-primary"
          onClick={() => onMove('weather')}
        >
          상세 날씨 분석 →
        </button>

        <p className="dx-summary">
          Open-Meteo 예보 기반 · 현장 밝기에 따라
          촬영 설정을 조절하세요.
        </p>
      </article>

      {/* 실제 최근 촬영 기록 */}

      <article className="dashboard-panel dx-panel">
        <div className="dx-heading">
          <h3>최근 촬영 기록</h3>

          <button
            className="dx-more"
            onClick={() => onMove('recent')}
          >
            더보기 →
          </button>
        </div>

        {recentPhotos.length === 0 ? (
          <div className="dx-empty">
            <span className="dx-empty-icon">
              ◎
            </span>

            아직 촬영 기록이 없습니다.

            <p>
              가상 촬영에서 사진을 찍으면
              이곳에 자동으로 표시됩니다.
            </p>

            <button
              className="dx-primary"
              onClick={() => onMove('practice')}
            >
              가상 촬영 시작 →
            </button>
          </div>
        ) : (
          <div className="dx-record-list">
            {recentPhotos.map((record, index) => (
              <div
                className="dx-record"
                key={record.id}
              >
                <div className="dx-preview">
                  <div className="dx-preview-inner">
                    <PracticePreview record={record} />
                  </div>
                </div>

                <div className="dx-record-info">
                  {index === 0 && (
                    <span className="dx-latest">
                      LATEST · 최근 촬영
                    </span>
                  )}

                  <strong>{record.title}</strong>

                  <small>{record.date}</small>

                  <small>
                    {record.placeName || '가상 촬영'}
                  </small>
                </div>

                <button
                  className="dx-record-link"
                  aria-label={`${record.title} 기록 보기`}
                  onClick={() => onMove('recent')}
                />
              </div>
            ))}
          </div>
        )}

        <p className="dx-summary">
          전체 촬영 기록 {records.length}장
          {' · '}
          최신 {recentPhotos.length}장 표시
        </p>

        <button
          className="dx-primary"
          onClick={() => onMove('recent')}
        >
          전체 촬영 기록 보기 →
        </button>
      </article>
    </>
  )
}

export default DashboardPage
