

import { useEffect, useState } from 'react'
import type { MenuId } from '../App'

type Position = {
  lat: number
  lon: number
}

type City = Position & {
  name: string
}

type Spot = City & {
  category: string
}

type Weather = {
  current: {
    time: string
    temperature_2m: number
    apparent_temperature: number
    relative_humidity_2m: number
    weather_code: number
    cloud_cover: number
    precipitation: number
    wind_speed_10m: number
    is_day: number
  }
  hourly: {
    time: string[]
    temperature_2m: number[]
    weather_code: number[]
    cloud_cover: number[]
    precipitation_probability: number[]
    wind_speed_10m: number[]
    is_day: number[]
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
    sunrise: string[]
    sunset: string[]
    precipitation_probability_max: number[]
  }
}

type Recommendation = {
  spot: Spot
  distance: number
  score: number | null
  weather: Weather | null
}

const cityRows: [string, number, number][] = [
  ['서울', 37.5665, 126.978],
  ['부산', 35.1796, 129.0756],
  ['대구', 35.8714, 128.6014],
  ['인천', 37.4563, 126.7052],
  ['광주', 35.1595, 126.8526],
  ['대전', 36.3504, 127.3845],
  ['울산', 35.5384, 129.3114],
  ['세종', 36.48, 127.289],
  ['경기 수원', 37.2636, 127.0286],
  ['경기 고양', 37.6584, 126.832],
  ['경기 성남', 37.42, 127.1265],
  ['강원 춘천', 37.8813, 127.7298],
  ['강원 강릉', 37.7519, 128.8761],
  ['강원 속초', 38.207, 128.5918],
  ['충북 청주', 36.6424, 127.489],
  ['충북 충주', 36.991, 127.926],
  ['충남 천안', 36.8151, 127.1139],
  ['충남 공주', 36.4465, 127.119],
  ['충남 보령', 36.333, 126.612],
  ['전북 전주', 35.8242, 127.148],
  ['전북 군산', 35.9677, 126.7366],
  ['전남 여수', 34.7604, 127.6622],
  ['전남 순천', 34.9506, 127.4872],
  ['전남 목포', 34.8118, 126.3922],
  ['경북 경주', 35.8562, 129.2247],
  ['경북 포항', 36.019, 129.3435],
  ['경북 안동', 36.5684, 128.7294],
  ['경남 창원', 35.228, 128.681],
  ['경남 진주', 35.18, 128.1076],
  ['경남 통영', 34.8544, 128.4332],
  ['제주', 33.4996, 126.5312],
  ['제주 서귀포', 33.2541, 126.5601],
]

const cities: City[] = cityRows.map(
  ([name, lat, lon]) => ({ name, lat, lon })
)

const spotRows: [string, string, number, number][] = [
  ['서울숲', '자연', 37.5446, 127.037],
  ['낙산공원', '야경', 37.5805, 127.0075],
  ['경복궁', '건축', 37.5796, 126.977],
  ['북촌한옥마을', '건축', 37.5826, 126.983],
  ['올림픽공원', '인물', 37.5209, 127.1215],
  ['남산서울타워', '야경', 37.5512, 126.9882],
  ['하늘공원', '자연', 37.568, 126.885],
  ['반포한강공원', '야경', 37.51, 126.996],
  ['광안리해수욕장', '야경', 35.1532, 129.1187],
  ['감천문화마을', '스냅', 35.0975, 129.0106],
  ['해운대해수욕장', '풍경', 35.1587, 129.1604],
  ['태종대', '풍경', 35.052, 129.087],
  ['흰여울문화마을', '스냅', 35.078, 129.045],
  ['성산일출봉', '풍경', 33.4581, 126.9425],
  ['섭지코지', '자연', 33.4239, 126.9302],
  ['한라산', '자연', 33.3617, 126.5292],
  ['협재해수욕장', '풍경', 33.394, 126.239],
  ['새별오름', '자연', 33.366, 126.357],
  ['사려니숲길', '자연', 33.43, 126.63],
  ['전주한옥마을', '건축', 35.815, 127.153],
  ['첨성대', '건축', 35.8347, 129.219],
  ['동궁과 월지', '야경', 35.8345, 129.2266],
  ['불국사', '건축', 35.79, 129.332],
  ['호미곶', '풍경', 36.077, 129.568],
  ['세종호수공원', '풍경', 36.4965, 127.2706],
  ['국립세종수목원', '자연', 36.492, 127.283],
  ['세종중앙공원', '풍경', 36.487, 127.275],
  ['금강보행교', '야경', 36.477, 127.284],
  ['고복자연공원', '풍경', 36.602, 127.238],
  ['한밭수목원', '자연', 36.3676, 127.3886],
  ['엑스포다리', '야경', 36.375, 127.389],
  ['대청호', '풍경', 36.477, 127.48],
  ['장태산자연휴양림', '자연', 36.216, 127.34],
  ['공산성', '건축', 36.462, 127.127],
  ['마곡사', '건축', 36.56, 127.018],
  ['상당산성', '풍경', 36.665, 127.544],
  ['청남대', '자연', 36.461, 127.491],
  ['독립기념관', '건축', 36.783, 127.223],
  ['경포해변', '풍경', 37.8057, 128.9088],
  ['정동진', '풍경', 37.69, 129.034],
  ['영금정', '풍경', 38.214, 128.602],
  ['대관령양떼목장', '자연', 37.69, 128.755],
  ['순천만습지', '자연', 34.885, 127.509],
  ['죽녹원', '자연', 35.325, 126.986],
  ['오동도', '자연', 34.745, 127.767],
  ['수원화성', '건축', 37.288, 127.014],
  ['송도센트럴파크', '야경', 37.393, 126.639],
  ['소래습지생태공원', '풍경', 37.41, 126.747],
  ['두물머리', '풍경', 37.532, 127.31],
  ['꽃지해수욕장', '풍경', 36.5, 126.337],
  ['도담삼봉', '풍경', 36.984, 128.343],
  ['수성못', '야경', 35.827, 128.618],
  ['태화강국가정원', '자연', 35.55, 129.294],
  ['대왕암공원', '풍경', 35.492, 129.44],
  ['광주호호수생태원', '자연', 35.183, 127.002],
  ['양림동역사문화마을', '스냅', 35.137, 126.916],
  ['진주성', '건축', 35.19, 128.08],
  ['동피랑벽화마을', '스냅', 34.846, 128.427],
]

const baseSpots: Spot[] = spotRows.map(
  ([name, category, lat, lon]) => ({
    name, category, lat, lon,
  })
)

function distanceKm(a: Position, b: Position) {
  const rad = Math.PI / 180

  const h =
    Math.sin((b.lat - a.lat) * rad / 2) ** 2 +
    Math.cos(a.lat * rad) *
    Math.cos(b.lat * rad) *
    Math.sin((b.lon - a.lon) * rad / 2) ** 2

  return 6371 * 2 * Math.asin(
    Math.sqrt(Math.min(1, h))
  )
}

function weatherText(code: number) {
  if (code === 0) return '맑음'
  if (code === 1) return '대체로 맑음'
  if (code === 2) return '구름 조금'
  if (code === 3) return '흐림'
  if (code === 45 || code === 48) return '안개'
  if (code >= 95) return '뇌우'

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return '눈'
  }

  return '비'
}

function weatherIcon(code: number, day = 1) {
  if (code <= 1) return day ? '☀️' : '🌙'
  if (code === 2) return '⛅'
  if (code === 3) return '☁️'
  if (code <= 48) return '🌫️'
  if (code >= 95) return '⛈️'

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return '🌨️'
  }

  return '🌧️'
}

function unsafeWeather(w: Weather) {
  const c = w.current

  return (
    c.weather_code >= 95 ||
    c.wind_speed_10m >= 40 ||
    c.precipitation >= 5 ||
    [56, 57, 66, 67].includes(c.weather_code)
  )
}

function calculateScore(
  code: number,
  cloud: number,
  wind: number,
  rain: number
) {
  if (code >= 95 || wind >= 40) return 0

  let score = 100

  score -= rain * 0.4
  score -= Math.max(0, wind - 5) * 1.2
  score -= Math.abs(cloud - 25) * 0.12

  if (code === 3) score -= 10
  if (code === 45 || code === 48) score -= 25
  if (code >= 51) score -= 25

  return Math.round(
    Math.max(0, Math.min(100, score))
  )
}

function weatherScore(w: Weather) {
  if (unsafeWeather(w)) return 0

  const c = w.current

  return calculateScore(
    c.weather_code,
    c.cloud_cover,
    c.wind_speed_10m,
    c.precipitation > 0 ? 100 : 0
  )
}

function scoreText(score: number) {
  if (score >= 85) return '촬영하기 매우 좋음'
  if (score >= 70) return '촬영하기 좋음'
  if (score >= 50) return '촬영 적합도 보통'
  return '현재 야외 촬영 비추천'
}

function timeOnly(value?: string) {
  return value?.split('T')[1]?.slice(0, 5) || '--:--'
}

function shiftTime(value: string, minutes: number) {
  const [h, m] = timeOnly(value).split(':').map(Number)
  if (!Number.isFinite(h + m)) return '--:--'

  const total = (h * 60 + m + minutes + 1440) % 1440

  return (
    String(Math.floor(total / 60)).padStart(2, '0') +
    ':' +
    String(total % 60).padStart(2, '0')
  )
}

async function fetchWeather(
  positions: Position[],
  signal?: AbortSignal
): Promise<Weather[]> {
  if (!positions.length) return []

  const params = new URLSearchParams({
    latitude: positions.map(p => p.lat).join(','),
    longitude: positions.map(p => p.lon).join(','),
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'weather_code',
      'cloud_cover',
      'precipitation',
      'wind_speed_10m',
      'is_day',
    ].join(','),
    hourly: [
      'temperature_2m',
      'weather_code',
      'cloud_cover',
      'precipitation_probability',
      'wind_speed_10m',
      'is_day',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'precipitation_probability_max',
    ].join(','),
    timezone: 'Asia/Seoul',
    forecast_days: '7',
    wind_speed_unit: 'kmh',
  })

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?${params}`,
    { signal }
  )

  if (!response.ok) {
    throw new Error('날씨 API 오류')
  }

  const data = await response.json()
  const result = Array.isArray(data) ? data : [data]

  if (
    result.length !== positions.length ||
    result.some(item => !item.current || !item.hourly || !item.daily)
  ) {
    throw new Error('날씨 데이터 오류')
  }

  return result
}

// 카카오 장소 검색 SDK
let weatherKakaoPromise: Promise<any> | null = null

function loadWeatherKakao(): Promise<any> {
  const win = window as any

  if (win.kakao?.maps?.services) {
    return Promise.resolve(win.kakao)
  }

  if (weatherKakaoPromise) {
    return weatherKakaoPromise
  }

  weatherKakaoPromise = new Promise<any>((resolve, reject) => {
    const key = import.meta.env.VITE_KAKAO_MAP_KEY

    if (!key) {
      reject(new Error('카카오 API 키 없음'))
      return
    }

    let timer: number

    const finish = () => {
      window.clearTimeout(timer)

      if (win.kakao?.maps?.services) {
        resolve(win.kakao)
      } else {
        reject(new Error('카카오 장소 검색 SDK 없음'))
      }
    }

    const initialize = () => {
      if (win.kakao?.maps?.load) {
        win.kakao.maps.load(finish)
      } else {
        finish()
      }
    }

    timer = window.setTimeout(() => {
      reject(new Error('카카오 SDK 연결 시간 초과'))
    }, 10000)

    if (win.kakao?.maps?.load) {
      initialize()
      return
    }

    const existing = document.querySelector(
      'script[src*="dapi.kakao.com/v2/maps/sdk.js"]'
    )

    if (existing) {
      existing.addEventListener('load', initialize, {
        once: true,
      })

      existing.addEventListener('error', () => {
        window.clearTimeout(timer)
        reject(new Error('카카오 SDK 오류'))
      }, { once: true })

      return
    }

    const script = document.createElement('script')

    script.src =
      'https://dapi.kakao.com/v2/maps/sdk.js' +
      `?appkey=${encodeURIComponent(key)}` +
      '&autoload=false&libraries=services'

    script.async = true
    script.onload = initialize

    script.onerror = () => {
      window.clearTimeout(timer)
      script.remove()
      reject(new Error('카카오 SDK 오류'))
    }

    document.head.appendChild(script)
  }).catch(error => {
    weatherKakaoPromise = null
    throw error
  })

  return weatherKakaoPromise
}

// 현재 위치 주변 관광지 및 공원 검색
async function searchNearbySpots(
  center: Position,
  radius: number
): Promise<Spot[]> {
  const kakao = await loadWeatherKakao()
  const places = new kakao.maps.services.Places()

  const location = new kakao.maps.LatLng(
    center.lat,
    center.lon
  )

  const options = {
    location,
    radius: Math.min(radius * 1000, 20000),
    sort: kakao.maps.services.SortBy.DISTANCE,
    size: 15,
  }

  function search(
    keyword: string,
    category: string
  ): Promise<Spot[]> {
    return new Promise(resolve => {
      const timer = window.setTimeout(
        () => resolve([]),
        8000
      )

      places.keywordSearch(
        keyword,
        (data: any[], status: string) => {
          window.clearTimeout(timer)

          if (status !== kakao.maps.services.Status.OK) {
            resolve([])
            return
          }

          resolve(
            data.map(item => ({
              name: item.place_name,
              lat: Number(item.y),
              lon: Number(item.x),
              category,
            })).filter(item =>
              Number.isFinite(item.lat) &&
              Number.isFinite(item.lon)
            )
          )
        },
        options
      )
    })
  }

  const results = await Promise.all([
    search('관광명소', '풍경'),
    search('공원', '자연'),
    search('수목원', '자연'),
    search('전망대', '풍경'),
  ])

  return results.flat()
}

function readFavorites(): Spot[] {
  try {
    const data = JSON.parse(
      localStorage.getItem(
        'photoshoot-favorite-spots'
      ) || '[]'
    )

    if (!Array.isArray(data)) return []

    return data.filter(item =>
      typeof item?.name === 'string' &&
      Number.isFinite(item.lat) &&
      Number.isFinite(item.lon)
    )
  } catch {
    return []
  }
}

function cameraSettings(w: Weather) {
  const c = w.current

  if (!c.is_day) {
    return ['F8', '2초', '100', '4000K']
  }

  if (c.weather_code >= 51 || c.cloud_cover >= 80) {
    return ['F4', '1/125', '400', '6500K']
  }

  if (c.cloud_cover >= 40) {
    return ['F5.6', '1/250', '200', '6000K']
  }

  return ['F8', '1/250', '100', '5500K']
}

function WeatherPage(
  _props: { onMove: (menu: MenuId) => void }
) {
  const [city, setCity] = useState<City>(cities[7])
  const [origin, setOrigin] = useState<Position | null>(null)
  const [radius, setRadius] = useState(30)

  const [weather, setWeather] = useState<Weather | null>(null)

  const [national, setNational] = useState<
    { city: City; weather: Weather }[]
  >([])

  const [recommendations, setRecommendations] =
    useState<Recommendation[]>([])

  const [loading, setLoading] = useState(true)
  const [nationalLoading, setNationalLoading] = useState(true)
  const [recommendLoading, setRecommendLoading] = useState(true)

  const [error, setError] = useState('')
  const [nationalError, setNationalError] = useState('')
  const [recommendError, setRecommendError] = useState('')
  const [locationError, setLocationError] = useState('')
  const [refresh, setRefresh] = useState(0)
  const [showNational, setShowNational] = useState(true)
  const [candidateCount, setCandidateCount] = useState(0)
  const [recommendNotice, setRecommendNotice] = useState('')

  function getLocation() {
    setLocationError('')

    if (!navigator.geolocation) {
      setLocationError('현재 위치를 지원하지 않는 브라우저입니다.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      position => {
        const p = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        }

        setOrigin(p)
        setCity({
          name: '현재 위치',
          ...p,
        })
      },
      () => {
        setLocationError(
          '위치 권한을 허용하거나 지역을 직접 선택해 주세요.'
        )
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 60000,
      }
    )
  }

  useEffect(() => {
    getLocation()

    const timer = window.setInterval(
      () => setRefresh(old => old + 1),
      600000
    )

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    setLoading(true)
    setError('')
    setWeather(null)

    fetchWeather([city], controller.signal)
      .then(data => {
        if (!controller.signal.aborted) {
          setWeather(data[0])
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError('날씨 조회 실패. 새로고침해 주세요.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [city, refresh])

  useEffect(() => {
    const controller = new AbortController()

    setNationalLoading(true)
    setNationalError('')

    fetchWeather(cities, controller.signal)
      .then(data => {
        if (!controller.signal.aborted) {
          setNational(
            cities.map((item, index) => ({
              city: item,
              weather: data[index],
            }))
          )
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setNationalError('전국 날씨 조회에 실패했습니다.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setNationalLoading(false)
        }
      })

    return () => controller.abort()
  }, [refresh])

  // 개선된 주변 명소 추천
  useEffect(() => {
    const controller = new AbortController()
    const center = city

    setRecommendLoading(true)
    setRecommendError('')
    setRecommendNotice('')
    setRecommendations([])
    setCandidateCount(0)

    async function recommend() {
      try {
        let nearby: Spot[] = []
        let searchFailed = false

        try {
          nearby = await searchNearbySpots(
            center,
            radius
          )
        } catch {
          searchFailed = true
        }

        if (controller.signal.aborted) return

        const merged = new Map<string, Spot>()

        const allSpots = [
          ...baseSpots,
          ...readFavorites(),
          ...nearby,
        ]

        allSpots.forEach(spot => {
          const key = spot.name.replace(/\s/g, '')

          if (!merged.has(key)) {
            merged.set(key, spot)
          }
        })

        const candidates = Array.from(merged.values())
          .map(spot => ({
            spot,
            distance: distanceKm(center, spot),
          }))
          .filter(item => item.distance <= radius)
          .sort((a, b) => a.distance - b.distance)

        setCandidateCount(candidates.length)

        if (searchFailed) {
          setRecommendNotice(
            '카카오 장소 검색을 사용할 수 없어 기본 명소와 관심 명소를 분석합니다.'
          )
        }

        if (!candidates.length) {
          setRecommendError(
            '반경 내 등록된 명소가 없습니다. 반경을 넓혀 주세요.'
          )
          return
        }

        const selected = candidates.slice(0, 20)

        let weatherData: Weather[] = []

        try {
          weatherData = await fetchWeather(
            selected.map(item => item.spot),
            controller.signal
          )
        } catch {
          if (controller.signal.aborted) return

          setRecommendNotice(
            '명소별 날씨 조회에 실패하여 가까운 장소를 거리순으로 표시합니다.'
          )
        }

        if (controller.signal.aborted) return

        const result: Recommendation[] = selected.map(
          (item, index) => {
            const w = weatherData[index] || null

            if (!w) {
              return {
                ...item,
                score: null,
                weather: null,
              }
            }

            let score =
              weatherScore(w) * 0.75 +
              (1 - item.distance / radius) * 25

            if (!w.current.is_day) {
              score += item.spot.category === '야경'
                ? 8
                : -25
            }

            if (unsafeWeather(w)) {
              score = 0
            }

            return {
              ...item,
              weather: w,
              score: Math.round(
                Math.max(0, Math.min(100, score))
              ),
            }
          }
        )

        // 낮은 점수의 명소도 삭제하지 않음
        result.sort((a, b) => {
          const scoreDifference =
            (b.score ?? -1) - (a.score ?? -1)

          return scoreDifference ||
            a.distance - b.distance
        })

        setRecommendations(result.slice(0, 3))
      } catch {
        if (!controller.signal.aborted) {
          setRecommendError(
            '주변 명소를 불러오지 못했습니다.'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setRecommendLoading(false)
        }
      }
    }

    void recommend()

    return () => controller.abort()
  }, [city, radius, refresh])

  const rankedCities = [...national]
    .filter(item =>
      !unsafeWeather(item.weather) &&
      item.weather.current.is_day === 1 &&
      weatherScore(item.weather) >= 50
    )
    .sort((a, b) =>
      weatherScore(b.weather) - weatherScore(a.weather)
    )
    .slice(0, 3)

  const hours = weather
    ? weather.hourly.time
        .map((time, index) => ({ time, index }))
        .filter(item =>
          item.time >= weather.current.time.slice(0, 13) + ':00'
        )
        .slice(0, 12)
    : []

  return (
    <section className="pw-page">
      <style>{`
        .pw-page {
          width:100%;
          min-width:0;
          padding:10px 0 40px;
          color:#f4eee1;
        }

        .pw-page * {
          box-sizing:border-box;
        }

        .pw-page h2,.pw-page h3,.pw-page p {
          margin:0;
        }

        .pw-page h2 {
          font-size:27px;
          margin:12px 0;
        }

        .pw-page h3 {
          font-size:18px;
          color:#e9ca91;
          margin-bottom:18px;
        }

        .pw-page small {
          color:#b3a58d;
        }

        .pw-page button,.pw-page select {
          font:inherit;
          padding:11px 15px;
          border:1px solid #51442f;
          background:#252117;
          color:#e7d4ad;
          border-radius:8px;
          cursor:pointer;
        }

        .pw-page button:hover {
          background:#3a3020;
          border-color:#d5ad6b;
        }

        .pw-page a {
          color:#e7c58a;
          text-decoration:none;
        }

        .pw-page a:hover {
          text-decoration:underline;
        }

        .pw-hero {
          padding:28px;
          border:1px solid #403829;
          border-radius:12px;
          background:linear-gradient(135deg,#302719,#17140f);
          margin-bottom:18px;
        }

        .pw-hero small {
          color:#d5ad6b;
          letter-spacing:3px;
        }

        .pw-hero p {
          color:#b0a38e;
          line-height:1.8;
          font-size:13px;
        }

        .pw-toolbar {
          display:flex;
          flex-wrap:wrap;
          gap:10px;
          margin-bottom:18px;
        }

        .pw-card {
          background:#1c1912;
          border:1px solid #403829;
          border-radius:12px;
          padding:22px;
          margin-bottom:16px;
          min-width:0;
        }

        .pw-current {
          display:flex;
          align-items:center;
          justify-content:space-between;
          flex-wrap:wrap;
          gap:20px;
        }

        .pw-temp {
          font-size:64px;
          font-weight:700;
          color:#edcd90;
        }

        .pw-icon {
          font-size:72px;
        }

        .pw-score {
          font-size:36px;
          font-weight:700;
          color:#e5c48b;
        }

        .pw-grid {
          display:grid;
          grid-template-columns:repeat(4,minmax(0,1fr));
          gap:12px;
          margin-top:18px;
        }

        .pw-metric {
          padding:17px;
          background:#292319;
          border:1px solid #493d2a;
          border-radius:9px;
        }

        .pw-metric small {
          display:block;
          margin-bottom:10px;
        }

        .pw-metric strong {
          font-size:23px;
          color:#e8c78d;
        }

        .pw-top-grid {
          display:grid;
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:14px;
        }

        .pw-recommend {
          padding:20px;
          border:1px solid #54452e;
          border-radius:10px;
          background:linear-gradient(145deg,#30271a,#1a1711);
        }

        .pw-recommend h4 {
          font-size:21px;
          margin:12px 0;
          color:#f4ead6;
        }

        .pw-recommend p {
          font-size:13px;
          line-height:1.8;
          color:#bcb09b;
          margin:8px 0;
        }

        .pw-progress {
          height:6px;
          background:#403728;
          border-radius:10px;
          overflow:hidden;
          margin:12px 0;
        }

        .pw-progress div {
          height:100%;
          background:#d5ad6b;
          border-radius:10px;
        }

        .pw-hours {
          display:grid;
          grid-template-columns:repeat(12,minmax(65px,1fr));
          gap:8px;
          overflow-x:auto;
          padding-bottom:10px;
        }

        .pw-hour {
          text-align:center;
          font-size:12px;
          color:#c9bda6;
        }

        .pw-bar-space {
          height:100px;
          display:flex;
          align-items:flex-end;
          justify-content:center;
          margin:8px 0;
        }

        .pw-bar {
          width:25px;
          border-radius:5px 5px 0 0;
          background:linear-gradient(#e3c18a,#715b37);
        }

        .pw-week {
          display:grid;
          grid-template-columns:repeat(7,minmax(85px,1fr));
          gap:10px;
          overflow-x:auto;
        }

        .pw-day {
          text-align:center;
          padding:15px 8px;
          background:#262117;
          border-radius:9px;
          line-height:2;
          font-size:13px;
        }

        .pw-day span {
          display:block;
          font-size:28px;
        }

        .pw-national {
          display:grid;
          grid-template-columns:repeat(4,minmax(0,1fr));
          gap:10px;
        }

        .pw-city {
          text-align:left;
          line-height:1.9;
        }

        .pw-city strong {
          display:block;
          font-size:18px;
        }

        .pw-note {
          background:#2b2419;
          border:1px solid #4e412e;
          border-radius:8px;
          padding:13px;
          margin:12px 0;
          color:#d8c29b;
          font-size:13px;
          line-height:1.8;
        }

        .pw-heading {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:10px;
          flex-wrap:wrap;
          margin-bottom:16px;
        }

        .pw-heading h3 {
          margin:0;
        }

        .pw-warning {
          color:#e8ae78 !important;
          background:#39291b;
          border-radius:6px;
          padding:10px;
        }

        @media(max-width:1100px) {
          .pw-national {
            grid-template-columns:repeat(3,minmax(0,1fr));
          }
          .pw-top-grid {
            grid-template-columns:repeat(2,minmax(0,1fr));
          }
        }

        @media(max-width:650px) {
          .pw-grid,.pw-national {
            grid-template-columns:repeat(2,minmax(0,1fr));
          }
          .pw-top-grid {
            grid-template-columns:1fr;
          }
          .pw-card,.pw-hero {
            padding:16px;
          }
          .pw-temp,.pw-icon {
            font-size:48px;
          }
        }
                  /* 현재 날씨 글자 겹침 수정 */
        .pw-page .pw-current {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
          height: auto;
          min-height: 180px;
        }

        .pw-page .pw-current > div:not(.pw-icon) {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 8px;
          height: auto;
          min-width: 0;
        }

        .pw-page .pw-current .pw-temp {
          display: block;
          font-size: 64px;
          font-weight: 700;
          line-height: 1.2 !important;
          height: auto;
          margin: 0;
          color: #edcd90;
        }

        .pw-page .pw-current .pw-score {
          display: block;
          font-size: 36px;
          font-weight: 700;
          line-height: 1.3 !important;
          height: auto;
          margin: 0;
          color: #e5c48b;
        }

        .pw-page .pw-current p {
          display: block;
          position: static;
          line-height: 1.6 !important;
          margin: 0;
          font-size: 16px;
        }

        .pw-page .pw-current small {
          display: block;
          position: static;
          line-height: 1.6 !important;
          font-size: 14px;
          margin: 0;
        }

        .pw-page .pw-current .pw-icon {
          font-size: 72px;
          line-height: 1.4;
          height: auto;
          text-align: center;
        }

        @media (max-width: 650px) {
          .pw-page .pw-current .pw-temp {
            font-size: 48px;
          }

          .pw-page .pw-current .pw-score {
            font-size: 28px;
          }

          .pw-page .pw-current .pw-icon {
            font-size: 48px;
          }
        }
      `}</style>

      <div className="pw-hero">
        <small>WEATHER & PHOTOGRAPHY</small>
        <h2>오늘, 어디에서 사진을 찍을까요?</h2>
        <p>
          전국 날씨와 현재 위치를 분석하여
          촬영하기 좋은 장소와 시간을 추천합니다.
        </p>
      </div>

      <div className="pw-toolbar">
        <select
          value={city.name}
          aria-label="지역 선택"
          onChange={event => {
            if (event.target.value === '현재 위치') {
              if (origin) {
                setCity({
                  name: '현재 위치',
                  ...origin,
                })
              }
              return
            }

            const found = cities.find(
              item => item.name === event.target.value
            )

            if (found) setCity(found)
          }}
        >
          {origin && (
            <option value="현재 위치">현재 위치</option>
          )}

          {cities.map(item => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>

        <button onClick={getLocation}>
          ◎ 현재 위치
        </button>

        <button onClick={() => setRefresh(old => old + 1)}>
          ↻ 새로고침
        </button>
      </div>

      {locationError && (
        <div className="pw-note">{locationError}</div>
      )}

      {loading && (
        <div className="pw-note">날씨를 불러오는 중...</div>
      )}

      {error && (
        <div className="pw-note">{error}</div>
      )}

      {weather && (
        <div className="pw-card">
          <div className="pw-current">
            <div>
              <small>{city.name} · 현재 날씨</small>

              <div className="pw-temp">
                {Math.round(weather.current.temperature_2m)}°
              </div>

              <p>
                {weatherText(weather.current.weather_code)}
              </p>

              <small>
                체감 {weather.current.apparent_temperature}°C
              </small>
            </div>

            <div className="pw-icon">
              {weatherIcon(
                weather.current.weather_code,
                weather.current.is_day
              )}
            </div>

            <div>
              <small>기상 촬영 적합도</small>

              <div className="pw-score">
                {weatherScore(weather)}/100
              </div>

              <p>{scoreText(weatherScore(weather))}</p>
            </div>
          </div>

          <div className="pw-grid">
            {[
              ['습도', `${weather.current.relative_humidity_2m}%`],
              ['풍속', `${(weather.current.wind_speed_10m / 3.6).toFixed(1)}m/s`],
              ['구름량', `${weather.current.cloud_cover}%`],
              ['강수량', `${weather.current.precipitation}mm`],
            ].map(([label, value]) => (
              <div className="pw-metric" key={label}>
                <small>{label}</small>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          {unsafeWeather(weather) && (
            <div className="pw-note">
              현재 야외 촬영을 권장하지 않습니다.
              기상특보와 현장 안전 상태를 확인하세요.
            </div>
          )}

          <p style={{ marginTop: 15 }}>
            <small>
              기상 데이터 기준:
              {' '}
              {weather.current.time.replace('T', ' ')}
              {' '}한국시간
            </small>
          </p>
        </div>
      )}

      {/* 주변 명소 추천 */}
      <div className="pw-card">
        <div className="pw-heading">
         <h3>
  {city.name === '현재 위치'
    ? '내 주변 촬영 명소'
    : `${city.name} 주변 촬영 명소`} TOP 3
</h3>

          <select
            value={radius}
            aria-label="추천 반경"
            onChange={event =>
              setRadius(Number(event.target.value))
            }
          >
            {[5, 10, 20, 30, 50].map(value => (
              <option key={value} value={value}>
                반경 {value}km
              </option>
            ))}
          </select>
        </div>

        <small>
          {city.name === '현재 위치'
  ? '현재 위치'
  : city.name + ' 중심 좌표'}
          {' '}기준 · 직선거리 · 날씨 분석
        </small>

        <p style={{ marginTop: 8 }}>
          <small>
            반경 내 검색된 명소: {candidateCount}개
          </small>
        </p>

        {recommendLoading && (
          <div className="pw-note">
            주변 관광명소와 공원, 날씨를 분석하고 있습니다...
          </div>
        )}

        {recommendNotice && (
          <div className="pw-note">{recommendNotice}</div>
        )}

        {recommendError && (
          <div className="pw-note">{recommendError}</div>
        )}

        <div
          className="pw-top-grid"
          style={{ marginTop: 18 }}
        >
          {recommendations.map((item, index) => (
            <article
              className="pw-recommend"
              key={item.spot.name}
            >
              <small style={{ color: '#d5ad6b' }}>
                NEARBY SPOT 0{index + 1}
              </small>

              <h4>{item.spot.name}</h4>

              <p>{item.spot.category} 촬영 명소</p>

              <div className="pw-score">
                {item.score === null
                  ? '미평가'
                  : `${item.score}점`}
              </div>

              {item.score !== null && (
                <>
                  <div className="pw-progress">
                    <div style={{
                      width: `${item.score}%`,
                    }} />
                  </div>

                  <p>{scoreText(item.score)}</p>
                </>
              )}

              <p>
                현재 기준 위치에서
                {' '}
                {item.distance.toFixed(1)}km
              </p>

              {item.weather && (
                <>
                  <p>
                    {weatherIcon(
                      item.weather.current.weather_code,
                      item.weather.current.is_day
                    )}
                    {' '}
                    {weatherText(
                      item.weather.current.weather_code
                    )}
                    {' · '}
                    {Math.round(
                      item.weather.current.temperature_2m
                    )}°C
                  </p>

                  <p>
                    구름량
                    {' '}
                    {item.weather.current.cloud_cover}%
                    {' · 풍속 '}
                    {(item.weather.current.wind_speed_10m / 3.6).toFixed(1)}m/s
                  </p>
                </>
              )}

              {item.score !== null && item.score < 50 && (
                <p className="pw-warning">
                  가까운 명소이지만 현재 야외 촬영은
                  권장하지 않습니다.
                  날씨가 좋아진 후 방문하세요.
                </p>
              )}

              {item.score === null && (
                <p className="pw-warning">
                  날씨 미확인 장소입니다.
                  방문 전 기상 상태를 확인하세요.
                </p>
              )}

              {item.weather && !item.weather.current.is_day && (
                <p>
                  야간에는 개방 시간과 조명,
                  안전한 접근 여부를 확인하세요.
                </p>
              )}

              <p>
                {item.spot.category === '야경'
                  ? '도시 조명과 야경 촬영'
                  : item.spot.category === '자연'
                  ? '자연과 풍경 촬영'
                  : item.spot.category === '건축'
                  ? '건축물과 구도 촬영'
                  : '풍경 및 스냅 촬영'}
              </p>

              <a
                href={`https://map.kakao.com/link/map/${encodeURIComponent(item.spot.name)},${item.spot.lat},${item.spot.lon}`}
                target="_blank"
                rel="noreferrer"
              >
                지도에서 위치 보기 ↗
              </a>

              <br />

              <a
                href={`https://map.kakao.com/link/to/${encodeURIComponent(item.spot.name)},${item.spot.lat},${item.spot.lon}`}
                target="_blank"
                rel="noreferrer"
              >
                길찾기 ↗
              </a>
            </article>
          ))}
        </div>

        <p style={{ marginTop: 15 }}>
          <small>
            카카오 장소 검색 및 기본 촬영 명소 기반.
            장소의 실제 개방 여부는 별도로 확인해야 합니다.
          </small>
        </p>
      </div>

      {weather && (
        <>
          <div className="pw-card">
            <h3>시간대별 촬영 적합도</h3>

            <div className="pw-hours">
              {hours.map(({ time, index }) => {
                const score = calculateScore(
                  weather.hourly.weather_code[index],
                  weather.hourly.cloud_cover[index],
                  weather.hourly.wind_speed_10m[index],
                  weather.hourly.precipitation_probability[index]
                )

                return (
                  <div className="pw-hour" key={time}>
                    <small>{time.slice(5, 10)}</small>
                    <div>{timeOnly(time)}</div>

                    <div style={{ fontSize: 24 }}>
                      {weatherIcon(
                        weather.hourly.weather_code[index],
                        weather.hourly.is_day[index]
                      )}
                    </div>

                    <strong>{score}점</strong>

                    <div className="pw-bar-space">
                      <div
                        className="pw-bar"
                        style={{ height: `${score}%` }}
                      />
                    </div>

                    <div>
                      {Math.round(
                        weather.hourly.temperature_2m[index]
                      )}°
                    </div>

                    <small>
                      강수
                      {' '}
                      {weather.hourly.precipitation_probability[index]}%
                    </small>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="pw-card">
            <h3>골든아워 및 추천 촬영 시간</h3>

            <div className="pw-grid">
              {[
                [
                  '🌅 일출',
                  timeOnly(weather.daily.sunrise[0]),
                ],
                [
                  '🌄 일몰',
                  timeOnly(weather.daily.sunset[0]),
                ],
                [
                  '아침 골든아워',
                  timeOnly(weather.daily.sunrise[0]) +
                  ' ~ ' +
                  shiftTime(weather.daily.sunrise[0], 60),
                ],
                [
                  '저녁 골든아워',
                  shiftTime(weather.daily.sunset[0], -60) +
                  ' ~ ' +
                  timeOnly(weather.daily.sunset[0]),
                ],
              ].map(([label, value]) => (
                <div className="pw-metric" key={label}>
                  <small>{label}</small>
                  <strong style={{ fontSize: 18 }}>
                    {value}
                  </strong>
                </div>
              ))}
            </div>

            <div className="pw-note">
              일출 직후와 일몰 직전 약 1시간을
              골든아워 예상 시간으로 표시합니다.
            </div>
          </div>

          <div className="pw-card">
            <h3>날씨별 추천 카메라 설정</h3>

            <div className="pw-grid">
              {[
                '조리개',
                '셔터스피드',
                'ISO',
                '화이트밸런스',
              ].map((label, index) => (
                <div className="pw-metric" key={label}>
                  <small>{label}</small>

                  <strong>
                    {cameraSettings(weather)[index]}
                  </strong>
                </div>
              ))}
            </div>

            <div className="pw-note">
              추천 설정은 촬영 시작값입니다.
              실제 밝기와 피사체에 맞게 조절하세요.
              야간 장노출에는 삼각대를 사용하세요.
            </div>
          </div>

          <div className="pw-card">
            <h3>향후 7일 날씨 예보</h3>

            <div className="pw-week">
              {weather.daily.time.map((date, index) => (
                <div className="pw-day" key={date}>
                  <small>
                    {index === 0 ? '오늘' : date.slice(5)}
                  </small>

                  <span>
                    {weatherIcon(
                      weather.daily.weather_code[index]
                    )}
                  </span>

                  <div>
                    {weatherText(
                      weather.daily.weather_code[index]
                    )}
                  </div>

                  <strong>
                    {Math.round(
                      weather.daily.temperature_2m_max[index]
                    )}°
                  </strong>

                  {' / '}

                  <small>
                    {Math.round(
                      weather.daily.temperature_2m_min[index]
                    )}°
                  </small>

                  <div>
                    강수
                    {' '}
                    {weather.daily.precipitation_probability_max[index]}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="pw-card">
        <h3>전국 주간 촬영 추천 지역 TOP 3</h3>

        {nationalLoading && (
          <div className="pw-note">전국 날씨 분석 중...</div>
        )}

        {nationalError && (
          <div className="pw-note">{nationalError}</div>
        )}

        {!nationalLoading &&
          !nationalError &&
          !rankedCities.length && (
            <div className="pw-note">
              현재 주간 촬영 추천 조건을 만족하는
              지역이 없습니다.
            </div>
          )}

        <div className="pw-top-grid">
          {rankedCities.map((item, index) => (
            <article
              className="pw-recommend"
              key={item.city.name}
            >
              <small>BEST REGION 0{index + 1}</small>

              <h4>{item.city.name}</h4>

              <div className="pw-score">
                {weatherScore(item.weather)}점
              </div>

              <p>
                {weatherIcon(
                  item.weather.current.weather_code
                )}
                {' '}
                {weatherText(
                  item.weather.current.weather_code
                )}
                {' · '}
                {Math.round(
                  item.weather.current.temperature_2m
                )}°C
              </p>

              <button onClick={() => {
                setCity(item.city)
                document.querySelector('.pw-hero')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}>
                상세 날씨 확인
              </button>
            </article>
          ))}
        </div>
      </div>

      <div className="pw-card">
        <div className="pw-heading">
          <h3>전국 지역별 현재 날씨</h3>

          <button onClick={() =>
            setShowNational(old => !old)
          }>
            {showNational ? '접기' : '펼치기'}
          </button>
        </div>

        {showNational && (
          <div className="pw-national">
            {national.map(item => (
              <button
                className="pw-city"
                key={item.city.name}
                onClick={() => {
                  setCity(item.city)

                  document.querySelector('.pw-hero')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                    })
                }}
              >
                <small>{item.city.name}</small>

                <strong>
                  {weatherIcon(
                    item.weather.current.weather_code,
                    item.weather.current.is_day
                  )}
                  {' '}
                  {Math.round(
                    item.weather.current.temperature_2m
                  )}°C
                </strong>

                {weatherText(
                  item.weather.current.weather_code
                )}

                <div>
                  <small>
                    촬영 적합도
                    {' '}
                    {weatherScore(item.weather)}점
                  </small>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="pw-note">
        기상 데이터:
        {' '}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noreferrer"
        >
          Open-Meteo
        </a>

        {' · 장소 데이터: 카카오 장소 검색'}

        <br />

        10분마다 날씨를 다시 조회합니다.
        촬영 점수는 자체 평가 지표이며
        공식 기상 안전 지수가 아닙니다.

        <br />

        위치 권한을 허용하면 주변 검색과 날씨 조회를 위해
        위치 좌표가 API에 전송됩니다.
      </div>
    </section>
  )
}

export default WeatherPage
