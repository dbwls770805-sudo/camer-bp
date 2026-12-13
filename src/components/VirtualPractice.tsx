
import {
  useEffect,
  useRef,
  useState,
  type WheelEvent as ReactWheelEvent,
} from 'react'
import { Viewer } from 'mapillary-js'
import 'mapillary-js/dist/mapillary.css'
import type { PracticeRecord } from '../types'

type Props = {
  onCapture: (
    record: PracticeRecord,
    previewBlob?: Blob
  ) => void
}

declare global {
  interface Window {
    kakao?: any
  }
}

const loadKakaoSdk = () =>
  new Promise<any>((resolve, reject) => {
    if (window.kakao?.maps) {
      window.kakao.maps.load(() => resolve(window.kakao))
      return
    }

    const key = import.meta.env.VITE_KAKAO_MAP_KEY

    if (!key) {
      reject(new Error('카카오맵 인증키가 없습니다.'))
      return
    }

    const script = document.createElement('script')
    script.dataset.kakaoMaps = 'true'
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${key}&libraries=services&autoload=false`

    script.onload = () => {
      window.kakao.maps.load(() => resolve(window.kakao))
    }

    script.onerror = () => {
      reject(new Error('카카오맵 연결 실패'))
    }

    document.head.appendChild(script)
  })

const apertures = [1.4, 1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22]

const shutterSpeeds = [
  30, 60, 125, 250, 500, 1000, 2000, 4000, 8000,
]

const isoValues = [
  100, 200, 400, 800, 1600, 3200, 6400,
]

function VirtualPractice({ onCapture }: Props) {
  const [query, setQuery] = useState('서울숲')

  const [coords, setCoords] = useState({
    lat: 37.5446,
    lon: 127.037,
  })

  const [source, setSource] =
    useState<'kakao' | 'mapillary'>('kakao')

  const [mapCollapsed, setMapCollapsed] = useState(false)
  const [status, setStatus] = useState('지도를 불러오는 중')
  const [error, setError] = useState<string | null>(null)

  const [heading, setHeading] = useState(0)
  const [pitch, setPitch] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [capturing, setCapturing] = useState(false)

  const [aperture, setAperture] = useState(5.6)
  const [shutterSpeed, setShutterSpeed] = useState(125)
  const [iso, setIso] = useState(100)

  const [gridEnabled, setGridEnabled] = useState(false)
  const [exposureEnabled, setExposureEnabled] = useState(true)

  const [panoId, setPanoId] = useState<string | undefined>()

  const [mapillaryIds, setMapillaryIds] =
    useState<string[]>([])

  const [mapillaryThumbs, setMapillaryThumbs] =
    useState<Record<string, string>>({})

  const [mapillaryIndex, setMapillaryIndex] = useState(0)

  const [mapillaryStatus, setMapillaryStatus] =
    useState('거리 사진 검색 전')

  const mapRef = useRef<HTMLDivElement>(null)
  const roadviewRef = useRef<HTMLDivElement>(null)
  const mapillaryRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  const viewerRef = useRef<Viewer | null>(null)
  const kakaoMapRef = useRef<any>(null)
  const roadviewObjRef = useRef<any>(null)

  const sourceRef = useRef(source)

  sourceRef.current = source

  const exposure = Math.log2(
    (5.6 / aperture) ** 2 *
    (125 / shutterSpeed) *
    (iso / 100)
  )

  const brightness = exposureEnabled
    ? Math.max(0.15, Math.min(3, 2 ** (exposure / 2)))
    : 1

  const loadRoadview = async (
    lat: number,
    lon: number
  ) => {
    setError(null)
    setStatus('카카오 로드뷰 검색 중')

    try {
      const kakao = await loadKakaoSdk()

      if (!roadviewRef.current) return

      const position = new kakao.maps.LatLng(lat, lon)

      const roadview =
        roadviewObjRef.current ||
        new kakao.maps.Roadview(roadviewRef.current)

      roadviewObjRef.current = roadview

      const client = new kakao.maps.RoadviewClient()

      client.getNearestPanoId(
        position,
        500,
        (id: number | null) => {
          if (!id) {
            setPanoId(undefined)
            setStatus('로드뷰를 찾을 수 없습니다.')
            setError('반경 500m 내 로드뷰가 없습니다.')
            return
          }

          setPanoId(String(id))

          roadview.setPanoId(id, position)

          roadview.setViewpoint({
            pan: heading,
            tilt: pitch,
            zoom: Math.round(zoom * 2),
          })

          setStatus('카카오 로드뷰 연결됨')
        }
      )
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : '로드뷰 연결 실패'
      )

      setStatus('로드뷰 연결 실패')
    }
  }

  const loadMapillary = async (
    lat: number,
    lon: number
  ) => {
    const token = import.meta.env.VITE_MAPILLARY_TOKEN

    if (!token) {
      setMapillaryStatus('Mapillary 인증키 없음')
      setError('Mapillary 인증키를 확인하세요.')
      return
    }

    setMapillaryStatus('거리 사진 검색 중')
    setError(null)

    const bbox =
      `${lon - 0.006},${lat - 0.004},` +
      `${lon + 0.006},${lat + 0.004}`

    try {
      const response = await fetch(
        `https://graph.mapillary.com/images?access_token=${encodeURIComponent(token)}&fields=id,thumb_1024_url,computed_geometry,computed_compass_angle&bbox=${bbox}&limit=30`
      )

      if (!response.ok) {
        throw new Error(`Mapillary 오류 ${response.status}`)
      }

      const data = await response.json()

      const ids: string[] = []
      const thumbs: Record<string, string> = {}

      for (const item of data.data || []) {
        if (item.id) {
          ids.push(item.id)

          if (item.thumb_1024_url) {
            thumbs[item.id] = item.thumb_1024_url
          }
        }
      }

      setMapillaryIds(ids)
      setMapillaryThumbs(thumbs)
      setMapillaryIndex(0)

      if (!ids.length) {
        setMapillaryStatus('주변 거리 사진 없음')
        setError('주변 공개 거리 사진이 없습니다.')
        return
      }

      setMapillaryStatus(
        `거리 사진 ${ids.length}개 발견`
      )
    } catch (reason) {
      setMapillaryIds([])

      setMapillaryStatus('거리 사진 조회 실패')

      setError(
        reason instanceof Error
          ? reason.message
          : 'Mapillary 연결 실패'
      )
    }
  }

  useEffect(() => {
    let cancelled = false

    const init = async () => {
      try {
        const kakao = await loadKakaoSdk()

        if (cancelled || !mapRef.current) return

        const position = new kakao.maps.LatLng(
          coords.lat,
          coords.lon
        )

        const map = new kakao.maps.Map(
          mapRef.current,
          {
            center: position,
            level: 3,
            draggable: true,
            scrollwheel: true,
          }
        )

        kakaoMapRef.current = map

        kakao.maps.event.addListener(
          map,
          'click',
          (event: any) => {
            const next = {
              lat: event.latLng.getLat(),
              lon: event.latLng.getLng(),
            }

            setCoords(next)
            setHeading(0)

            if (sourceRef.current === 'kakao') {
              void loadRoadview(next.lat, next.lon)
            } else {
              void loadMapillary(next.lat, next.lon)
            }
          }
        )

        await loadRoadview(coords.lat, coords.lon)
      } catch (reason) {
        setError(
          reason instanceof Error
            ? reason.message
            : '지도 초기화 실패'
        )
      }
    }

    void init()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (
      source !== 'mapillary' ||
      !mapillaryRef.current ||
      !mapillaryIds.length
    ) return

    const token = import.meta.env.VITE_MAPILLARY_TOKEN

    if (!token) return

    viewerRef.current?.remove()

    const viewer = new Viewer({
      accessToken: token,
      container: mapillaryRef.current,
      imageId: mapillaryIds[mapillaryIndex],
      component: {
        cover: false,
        sequence: true,
        cache: false,
      },
    })

    viewerRef.current = viewer

    viewer
      .moveTo(mapillaryIds[mapillaryIndex])
      .catch(() => undefined)

    return () => {
      viewer.remove()
      viewerRef.current = null
    }
  }, [source, mapillaryIds, mapillaryIndex])

  const searchPlace = async () => {
    if (!query.trim()) return

    setError(null)
    setStatus('장소 검색 중')

    try {
      const kakao = await loadKakaoSdk()
      const places = new kakao.maps.services.Places()

      places.keywordSearch(
        query.trim(),
        (results: any[], searchStatus: string) => {
          if (
            searchStatus !== kakao.maps.services.Status.OK ||
            !results.length
          ) {
            setError('장소를 찾을 수 없습니다.')
            return
          }

          const result = results[0]

          const next = {
            lat: Number(result.y),
            lon: Number(result.x),
          }

          setCoords(next)
          setHeading(0)

          if (kakaoMapRef.current) {
            kakaoMapRef.current.setCenter(
              new kakao.maps.LatLng(next.lat, next.lon)
            )

            kakaoMapRef.current.setLevel(3)
          }

          if (source === 'kakao') {
            void loadRoadview(next.lat, next.lon)
          } else {
            void loadMapillary(next.lat, next.lon)
          }
        }
      )
    } catch {
      setError('장소 검색 실패')
    }
  }

  const switchSource = (
    next: 'kakao' | 'mapillary'
  ) => {
    setSource(next)
    setError(null)

    if (next === 'kakao') {
      void loadRoadview(coords.lat, coords.lon)
    } else {
      void loadMapillary(coords.lat, coords.lon)
    }
  }

  const moveSmall = (
    deltaLat: number,
    deltaLon: number
  ) => {
    const next = {
      lat: coords.lat + deltaLat,
      lon: coords.lon + deltaLon,
    }

    setCoords(next)

    if (kakaoMapRef.current && window.kakao) {
      kakaoMapRef.current.panTo(
        new window.kakao.maps.LatLng(
          next.lat,
          next.lon
        )
      )
    }

    if (source === 'kakao') {
      void loadRoadview(next.lat, next.lon)
    } else {
      void loadMapillary(next.lat, next.lon)
    }
  }

  const rotateView = (delta: number) => {
    const next = (heading + delta + 360) % 360

    setHeading(next)

    roadviewObjRef.current?.setViewpoint({
      pan: next,
      tilt: pitch,
      zoom: Math.round(zoom * 2),
    })
  }

  const changePitch = (delta: number) => {
    const next = Math.max(
      -45,
      Math.min(45, pitch + delta)
    )

    setPitch(next)

    roadviewObjRef.current?.setViewpoint({
      pan: heading,
      tilt: next,
      zoom: Math.round(zoom * 2),
    })
  }

  const wheelZoom = (event: ReactWheelEvent) => {
    if (source !== 'kakao') return

    const next = Math.max(
      0.7,
      Math.min(
        2.5,
        zoom + (event.deltaY < 0 ? 0.1 : -0.1)
      )
    )

    setZoom(next)

    roadviewObjRef.current?.setViewpoint({
      pan: heading,
      tilt: pitch,
      zoom: Math.round(next * 2),
    })
  }

  const capture = async () => {
    if (capturing) return

    setCapturing(true)

    window.setTimeout(
      () => setCapturing(false),
      220
    )

    const now = new Date()

    const imageId =
      source === 'mapillary'
        ? mapillaryIds[mapillaryIndex]
        : undefined

    let previewBlob: Blob | undefined

    if (imageId && mapillaryThumbs[imageId]) {
      try {
        const response = await fetch(
          mapillaryThumbs[imageId]
        )

        if (response.ok) {
          previewBlob = await response.blob()
        }
      } catch {
        previewBlob = undefined
      }
    }

    const viewpoint =
      source === 'kakao'
        ? roadviewObjRef.current?.getViewpoint()
        : undefined

    const record: PracticeRecord = {
      id: crypto.randomUUID(),
      title: `${query.trim() || '가상 촬영'} 기록`,
      placeName: query.trim() || '가상 촬영 장소',
      date: now.toISOString().slice(0, 10).replaceAll('-', '.'),
      capturedAt: now.toISOString(),
      source:
        source === 'kakao'
          ? 'kakao-roadview'
          : 'mapillary',
      latitude: coords.lat,
      longitude: coords.lon,
      heading: viewpoint?.pan ?? heading,
      pitch: viewpoint?.tilt ?? pitch,
      zoom: viewpoint ? viewpoint.zoom / 2 : zoom,
      previewStored: false,
      panoId,
      imageId,
    }

    onCapture(record, previewBlob)
  }

  const fullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await rootRef.current?.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      setError('전체 화면을 실행할 수 없습니다.')
    }
  }

  const resetCamera = () => {
    setAperture(5.6)
    setShutterSpeed(125)
    setIso(100)
    setHeading(0)
    setPitch(0)
    setZoom(1)

    roadviewObjRef.current?.setViewpoint({
      pan: 0,
      tilt: 0,
      zoom: 2,
    })
  }

  return (
    <section
      ref={rootRef}
      className={
        mapCollapsed
          ? 'practice-screen map-collapsed'
          : 'practice-screen'
      }
    >
      <style>{`
        .ps-camera-panel {
          position: absolute;
          right: 16px;
          top: 100px;
          width: 220px;
          padding: 16px;
          background: rgba(15, 15, 15, .94);
          color: #f3ead8;
          border: 1px solid #665331;
          border-radius: 12px;
          z-index: 30;
          box-sizing: border-box;
          backdrop-filter: blur(12px);
        }

        .ps-camera-panel h3 {
          color: #d4b574;
          font-size: 15px;
          margin: 0 0 16px;
          letter-spacing: 2px;
        }

        .ps-camera-setting {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin-bottom: 14px;
        }

        .ps-camera-setting label {
          color: #c5bba9;
          font-size: 12px;
        }

        .ps-camera-setting select {
          width: 100%;
          padding: 10px;
          background: #24221e;
          border: 1px solid #5b4d35;
          color: #e7cb91;
          border-radius: 7px;
          font-size: 15px;
        }

        .ps-camera-panel button {
          padding: 8px;
          color: #e7cb91;
          background: #24221e;
          border: 1px solid #5b4d35;
          border-radius: 6px;
          cursor: pointer;
        }

        .ps-camera-panel button:hover {
          background: #51432b;
        }

        .ps-exposure-meter {
          text-align: center;
          border-top: 1px solid #4a4132;
          padding-top: 12px;
          margin-top: 12px;
        }

        .ps-camera-grid {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 5;
          background-image:
            linear-gradient(
              to right,
              transparent 33.1%,
              rgba(255,255,255,.5) 33.3%,
              transparent 33.5%,
              transparent 66.4%,
              rgba(255,255,255,.5) 66.6%,
              transparent 66.8%
            ),
            linear-gradient(
              to bottom,
              transparent 33.1%,
              rgba(255,255,255,.5) 33.3%,
              transparent 33.5%,
              transparent 66.4%,
              rgba(255,255,255,.5) 66.6%,
              transparent 66.8%
            );
        }

        .ps-camera-buttons {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          margin-top: 12px;
        }

        .ps-photo-info {
          position: absolute;
          bottom: 18px;
          left: 18px;
          z-index: 20;
          background: rgba(0,0,0,.75);
          color: #e7cb91;
          padding: 10px 14px;
          border-radius: 7px;
          font-size: 13px;
          pointer-events: none;
        }

        .ps-mapillary-controls {
          position: absolute;
          bottom: 85px;
          left: 16px;
          z-index: 20;
          display: flex;
          gap: 8px;
        }

        .ps-mapillary-controls button {
          background: #181818;
          color: #d4b574;
          border: 1px solid #665331;
          padding: 8px 12px;
          border-radius: 6px;
          cursor: pointer;
        }

        @media (max-width: 700px) {
          .ps-camera-panel {
            width: 145px;
            right: 8px;
            top: 95px;
            padding: 10px;
          }

          .ps-camera-setting {
            margin-bottom: 8px;
          }

          .ps-camera-setting select {
            padding: 6px;
            font-size: 12px;
          }

          .ps-camera-panel h3 {
            font-size: 12px;
            margin-bottom: 8px;
          }

          .ps-photo-info {
            font-size: 10px;
            left: 8px;
            bottom: 8px;
          }
        }
      `}</style>

      <div
        className={
          mapCollapsed
            ? 'practice-map collapsed'
            : 'practice-map'
        }
      >
        <div className="practice-map-toolbar">
          <input
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                void searchPlace()
              }
            }}
            placeholder="지역 또는 장소 검색"
          />

          <button onClick={searchPlace}>
            검색
          </button>
        </div>

        <div
          ref={mapRef}
          className="practice-kakao-map"
        />

        <button
          className="map-collapse"
          onClick={() => {
            setMapCollapsed((value) => !value)

            window.setTimeout(() => {
              kakaoMapRef.current?.relayout()
            }, 200)
          }}
        >
          {mapCollapsed ? '지도 열기' : '지도 접기'}
        </button>
      </div>

      <div
        className="practice-viewer"
        onWheel={wheelZoom}
        style={{ position: 'relative' }}
      >
        <div
          ref={roadviewRef}
          className={
            source === 'kakao'
              ? 'roadview-layer active'
              : 'roadview-layer'
          }
          style={{
            filter: `brightness(${brightness})`,
          }}
        />

        <div
          ref={mapillaryRef}
          className={
            source === 'mapillary'
              ? 'mapillary-layer active'
              : 'mapillary-layer'
          }
          style={{
            filter: `brightness(${brightness})`,
          }}
        />

        {gridEnabled && (
          <div className="ps-camera-grid" />
        )}

        {capturing && (
          <div className="shutter-flash" />
        )}

        <div className="practice-status">
          <span>
            {source === 'kakao'
              ? 'KAKAO ROADVIEW'
              : 'MAPILLARY'}
          </span>

          <strong>
            {source === 'kakao'
              ? status
              : mapillaryStatus}
          </strong>
        </div>

        {error && (
          <div className="practice-error">
            <strong>연결 안내</strong>
            <span>{error}</span>
          </div>
        )}

        <div className="source-switch">
          <button
            className={
              source === 'kakao' ? 'active' : ''
            }
            onClick={() => switchSource('kakao')}
          >
            로드뷰
          </button>

          <button
            className={
              source === 'mapillary' ? 'active' : ''
            }
            onClick={() => switchSource('mapillary')}
          >
            거리사진
          </button>
        </div>

        {source === 'kakao' && (
          <div className="practice-view-controls">
            <button onClick={() => rotateView(-15)}>
              ←
            </button>

            <button onClick={() => rotateView(15)}>
              →
            </button>

            <button onClick={() => changePitch(10)}>
              ↑
            </button>

            <button onClick={() => changePitch(-10)}>
              ↓
            </button>
          </div>
        )}

        <div className="practice-move-controls">
          <button
            onClick={() => moveSmall(0.00035, 0)}
          >
            ↑
          </button>

          <button
            onClick={() => moveSmall(0, -0.00035)}
          >
            ←
          </button>

          <button
            onClick={() => moveSmall(-0.00035, 0)}
          >
            ↓
          </button>

          <button
            onClick={() => moveSmall(0, 0.00035)}
          >
            →
          </button>
        </div>

        {source === 'mapillary' &&
          mapillaryIds.length > 0 && (
            <div className="ps-mapillary-controls">
              <button
                onClick={() =>
                  setMapillaryIndex(
                    (value) => Math.max(0, value - 1)
                  )
                }
              >
                이전
              </button>

              <button
                onClick={() =>
                  setMapillaryIndex(
                    (value) =>
                      Math.min(
                        mapillaryIds.length - 1,
                        value + 1
                      )
                  )
                }
              >
                다음
              </button>
            </div>
          )}

        <aside className="ps-camera-panel">
          <h3>CAMERA SETTINGS</h3>

          <div className="ps-camera-setting">
            <label>조리개 · APERTURE</label>

            <select
              value={aperture}
              onChange={(event) =>
                setAperture(Number(event.target.value))
              }
            >
              {apertures.map((value) => (
                <option key={value} value={value}>
                  F{value}
                </option>
              ))}
            </select>
          </div>

          <div className="ps-camera-setting">
            <label>셔터스피드 · SHUTTER</label>

            <select
              value={shutterSpeed}
              onChange={(event) =>
                setShutterSpeed(
                  Number(event.target.value)
                )
              }
            >
              {shutterSpeeds.map((value) => (
                <option key={value} value={value}>
                  1/{value}s
                </option>
              ))}
            </select>
          </div>

          <div className="ps-camera-setting">
            <label>감도 · ISO</label>

            <select
              value={iso}
              onChange={(event) =>
                setIso(Number(event.target.value))
              }
            >
              {isoValues.map((value) => (
                <option key={value} value={value}>
                  ISO {value}
                </option>
              ))}
            </select>
          </div>

          <div className="ps-exposure-meter">
            <div
              style={{
                fontSize: 12,
                color: '#aaa',
              }}
            >
              EXPOSURE
            </div>

            <div
              style={{
                fontSize: 23,
                color: '#d4b574',
                margin: '8px 0',
              }}
            >
              {exposure >= 0 ? '+' : ''}
              {exposure.toFixed(1)} EV
            </div>

            <div
              style={{
                height: 6,
                background: '#38332b',
                position: 'relative',
                borderRadius: 4,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: `${Math.max(
                    0,
                    Math.min(
                      100,
                      50 + exposure * 12.5
                    )
                  )}%`,
                  width: 5,
                  height: 12,
                  top: -3,
                  background: '#d4b574',
                  borderRadius: 3,
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 10,
                marginTop: 7,
              }}
            >
              <span>-4</span>
              <span>0</span>
              <span>+4</span>
            </div>
          </div>

          <div className="ps-camera-buttons">
            <button
              onClick={() =>
                setGridEnabled((value) => !value)
              }
            >
              격자 {gridEnabled ? 'ON' : 'OFF'}
            </button>

            <button
              onClick={() =>
                setExposureEnabled((value) => !value)
              }
            >
              노출 {exposureEnabled ? 'ON' : 'OFF'}
            </button>

            <button onClick={resetCamera}>
              초기화
            </button>
          </div>
        </aside>

        <div className="ps-photo-info">
          F{aperture}　1/{shutterSpeed}s　ISO {iso}
        </div>

        <button
          className="fullscreen-button"
          onClick={fullscreen}
          aria-label="전체 화면"
        >
          ⛶
        </button>

        <button
          className="shutter-button"
          onClick={capture}
          disabled={capturing}
          aria-label="가상 촬영"
        >
          <span />
        </button>
      </div>
    </section>
  )
}

export default VirtualPractice
