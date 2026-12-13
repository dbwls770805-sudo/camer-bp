
import { useState } from 'react'
import type { MenuId } from '../App'
import { equipmentLensBrands } from './LensPage'

type Mode =
  | 'camera-guide'
  | 'compatible-lenses'
  | 'recommended-lenses'

type Owned = {
  id: string
  name: string
}

type System = {
  mount: string
  crop: number
  cropMount?: string
}

const KEY = 'photoshoot-my-gear-v1'

const norm = (s: string) =>
  s.toLowerCase()
    .replace(/α/g, 'a')
    .replace(/[^a-z0-9가-힣]/g, '')

function readOwned(): Owned[] {
  try {
    const x: unknown = JSON.parse(
      localStorage.getItem(KEY) || '[]'
    )

    return Array.isArray(x)
      ? x.filter(
          (v): v is Owned =>
            v &&
            typeof v.id === 'string' &&
            typeof v.name === 'string'
        )
      : []
  } catch {
    return []
  }
}

// 카메라 기종별 마운트 정보

const systems: Array<{
  brand: string
  models: string
  system: System
}> = [
  {
    brand: 'Canon',
    models: 'EOS R|EOS RP|EOS R1|EOS R3|EOS R5|EOS R5 Mark II|EOS R6|EOS R6 Mark II|EOS R8',
    system: {
      mount: 'Canon RF',
      crop: 1,
      cropMount: 'Canon RF-S',
    },
  },
  {
    brand: 'Canon',
    models: 'EOS R7|EOS R10|EOS R50|EOS R100',
    system: {
      mount: 'Canon RF',
      crop: 1.6,
      cropMount: 'Canon RF-S',
    },
  },
  {
    brand: 'Canon',
    models: 'EOS 5D Mark IV|EOS 6D Mark II|EOS-1D X Mark III',
    system: { mount: 'Canon EF', crop: 1 },
  },
  {
    brand: 'Canon',
    models: 'EOS 90D|EOS 80D|EOS 70D|EOS 850D|EOS 800D|EOS 250D|EOS 200D',
    system: {
      mount: 'Canon EF',
      crop: 1.6,
      cropMount: 'Canon EF-S',
    },
  },
  {
    brand: 'Canon',
    models: 'EOS M50|EOS M6 Mark II|EOS M200',
    system: { mount: 'Canon EF-M', crop: 1.6 },
  },
  {
    brand: 'Sony',
    models: 'A1|A9|A9 II|A9 III|A7|A7 II|A7 III|A7 IV|A7R III|A7R IV|A7R V|A7S II|A7S III|A7C|A7C II|A7CR|ZV-E1',
    system: {
      mount: 'Sony E',
      crop: 1,
      cropMount: 'Sony E APS-C',
    },
  },
  {
    brand: 'Sony',
    models: 'A6000|A6100|A6300|A6400|A6500|A6600|A6700|ZV-E10',
    system: {
      mount: 'Sony E',
      crop: 1.5,
      cropMount: 'Sony E APS-C',
    },
  },
  {
    brand: 'Nikon',
    models: 'Z9|Z8|Z7|Z7II|Z6|Z6II|Z6III|Z5|Z f',
    system: {
      mount: 'Nikon Z',
      crop: 1,
      cropMount: 'Nikon Z DX',
    },
  },
  {
    brand: 'Nikon',
    models: 'Z50|Z50II|Z30|Z fc',
    system: {
      mount: 'Nikon Z',
      crop: 1.5,
      cropMount: 'Nikon Z DX',
    },
  },
  {
    brand: 'Nikon',
    models: 'D6|D5|D850|D810|D780|D750',
    system: { mount: 'Nikon F', crop: 1 },
  },
  {
    brand: 'Nikon',
    models: 'D500|D7500|D7200|D5600|D3500',
    system: { mount: 'Nikon F', crop: 1.5 },
  },
  {
    brand: 'Fujifilm',
    models: 'X-T1|X-T2|X-T3|X-T4|X-T5|X-T20|X-T30|X-T50|X-H1|X-H2|X-H2S|X-S10|X-S20|X-E3|X-E4|X-Pro2|X-Pro3',
    system: { mount: 'Fujifilm X', crop: 1.5 },
  },
  {
    brand: 'Fujifilm',
    models: 'GFX 50S|GFX 50R|GFX 100|GFX100S|GFX100 II',
    system: { mount: 'Fujifilm G', crop: 0.79 },
  },
  {
    brand: 'Panasonic',
    models: 'Lumix DC-S1|Lumix DC-S1R|Lumix DC-S1H|Lumix DC-S5|Lumix DC-S5II|Lumix S5 II|Lumix S9',
    system: { mount: 'L Mount', crop: 1 },
  },
  {
    brand: 'Panasonic',
    models: 'Lumix DC-G9|Lumix DC-G9 II|Lumix DC-GH5|Lumix DC-GH6|Lumix DC-GH7|Lumix DMC-G7|Lumix DMC-GX85|Lumix DC-GX9',
    system: { mount: 'MFT', crop: 2 },
  },
  {
    brand: 'OM System',
    models: 'OM-1|OM-1 Mark II|OM-5',
    system: { mount: 'MFT', crop: 2 },
  },
  {
    brand: 'Olympus',
    models: 'OM-D E-M1|OM-D E-M1 Mark II|OM-D E-M1 Mark III|OM-D E-M1X|OM-D E-M5|OM-D E-M5 Mark II|OM-D E-M5 Mark III|OM-D E-M10|OM-D E-M10 Mark IV|PEN E-P7|PEN-F (digital camera)',
    system: { mount: 'MFT', crop: 2 },
  },
  {
    brand: 'Leica',
    models: 'SL|SL2|SL3',
    system: { mount: 'L Mount', crop: 1 },
  },
  {
    brand: 'Sigma',
    models: 'fp|fp L',
    system: { mount: 'L Mount', crop: 1 },
  },
  {
    brand: 'Pentax',
    models: 'K-1|K-1 II',
    system: {
      mount: 'Pentax K',
      crop: 1,
      cropMount: 'Pentax K APS-C',
    },
  },
  {
    brand: 'Pentax',
    models: 'K-3|K-3 II|K-3 III|K-70|K-50|K-30|KP|K-5|K-7',
    system: {
      mount: 'Pentax K',
      crop: 1.5,
      cropMount: 'Pentax K APS-C',
    },
  },
  {
    brand: 'Hasselblad',
    models: 'X1D|X1D II 50C|X2D 100C|907X',
    system: { mount: 'Hasselblad X', crop: 0.79 },
  },
]

const systemMap = new Map(
  systems.flatMap((g) =>
    g.models.split('|').map((m) => [
      norm(g.brand + ' ' + m),
      g.system,
    ] as const)
  )
)

// 렌즈 모델명으로 마운트 분류

function mount(brand: string, n: string): string {
  if (brand === 'Canon') {
    if (/^RF-S\b/i.test(n)) return 'Canon RF-S'
    if (/^RF\b/i.test(n)) return 'Canon RF'
    if (/^EF-S\b/i.test(n)) return 'Canon EF-S'
    if (/^EF-M\b/i.test(n)) return 'Canon EF-M'
    if (/^EF\b/i.test(n)) return 'Canon EF'
  }

  if (brand === 'SONY') {
    if (/^FE /i.test(n)) return 'Sony E'
    if (/^E /i.test(n)) return 'Sony E APS-C'
  }

  if (brand === 'Nikon') {
    if (/^NIKKOR Z DX /i.test(n)) return 'Nikon Z DX'
    if (/^NIKKOR Z /i.test(n)) return 'Nikon Z'
    if (/^AF-S NIKKOR /i.test(n)) return 'Nikon F'
  }

  if (brand === 'FUJIFILM') {
    if (/^(XF|XC) /i.test(n)) return 'Fujifilm X'
    if (/^GF /i.test(n)) return 'Fujifilm G'
  }

  if (brand === 'LUMIX') {
    if (/^Lumix S /i.test(n)) return 'L Mount'
    if (/^(Lumix G|Leica DG) /i.test(n)) return 'MFT'
  }

  if (
    brand === 'OM SYSTEM' &&
    /^M\.Zuiko /i.test(n)
  ) return 'MFT'

  if (
    brand === 'LEICA' &&
    /-SL\b/i.test(n)
  ) return 'L Mount'

  if (brand === 'PENTAX') {
    if (/^HD DA /i.test(n)) return 'Pentax K APS-C'
    if (/^HD (D )?FA /i.test(n)) return 'Pentax K'
  }

  if (
    brand === 'Hasselblad' &&
    /^XCD /i.test(n)
  ) return 'Hasselblad X'

  if (brand === 'SAMYANG') {
    if (/ FE(?: II)?$/i.test(n)) return 'Sony E'
    if (/ E$/i.test(n)) return 'Sony E APS-C'
    if (/ X$/i.test(n)) return 'Fujifilm X'
  }

  if (
    brand === 'ZEISS' &&
    /^(Batis|Loxia) /i.test(n)
  ) return 'Sony E'

  return ''
}

// 기존 전체 렌즈 목록 재사용

const lenses = equipmentLensBrands
  .flatMap((b) =>
    b.models.map((name) => ({
      name,
      brand: b.name,
      mount: mount(b.name, name),
    }))
  )
  .filter((l) => l.mount)

const lensList = Array.from(
  new Map(
    lenses.map((l) => [
      l.brand + ':' + l.name,
      l,
    ])
  ).values()
)

const purposes = [
  '인물',
  '풍경',
  '여행',
  '일상',
  '야경',
  '스포츠',
  '접사',
]

// 촬영 목적별 추천 점수 계산

function evaluate(
  name: string,
  crop: number,
  purpose: string
) {
  const f = name.match(
    /(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*mm/i
  )

  const a = name.match(
    /\bF(\d+(?:\.\d+)?)/i
  )

  if (!f) return 0

  const low = Number(f[1]) * crop
  const high = Number(f[2] || f[1]) * crop
  const aperture = a ? Number(a[1]) : 99

  switch (purpose) {
    case '인물':
      return low <= 85 && high >= 50
        ? 4 + (aperture <= 2.8 ? 2 : 0)
        : 0

    case '풍경':
      return low <= 28
        ? 5 + (low <= 20 ? 2 : 0)
        : 0

    case '여행':
      return low <= 35 && high >= 50
        ? 5 + (high >= 90 ? 2 : 0)
        : 0

    case '일상':
      return low <= 50 && high >= 28
        ? 4 + (aperture <= 2.8 ? 2 : 0)
        : 0

    case '야경':
      return aperture <= 2.8 && low <= 50
        ? 5 + (aperture <= 2 ? 2 : 0)
        : 0

    case '스포츠':
      return high >= 135
        ? 5 + (aperture <= 2.8 ? 2 : 0)
        : 0

    case '접사':
      return /macro|\bMC\b/i.test(name)
        ? 7
        : 0

    default:
      return 0
  }
}

// 맞춤 카메라 추천 데이터

const cameraChoices = [
  {
    name: 'Canon EOS R50',
    level: '입문',
    purposes: ['여행', '일상', '영상'],
    reason: '작고 가벼운 APS-C 미러리스',
  },
  {
    name: 'Canon EOS R8',
    level: '중급',
    purposes: ['인물', '여행', '야경', '영상'],
    reason: '풀프레임 센서와 비교적 가벼운 바디',
  },
  {
    name: 'Sony α6400',
    level: '입문',
    purposes: ['여행', '일상', '인물'],
    reason: 'APS-C 센서와 렌즈 교환',
  },
  {
    name: 'Sony α7 IV',
    level: '중급',
    purposes: ['인물', '풍경', '야경', '영상'],
    reason: '풀프레임 사진 및 영상 겸용',
  },
  {
    name: 'Nikon Z50II',
    level: '입문',
    purposes: ['여행', '일상', '영상'],
    reason: 'APS-C 미러리스',
  },
  {
    name: 'Nikon Z8',
    level: '숙련',
    purposes: ['스포츠', '풍경', '영상'],
    reason: '고성능 풀프레임 바디',
  },
  {
    name: 'Fujifilm X-T5',
    level: '중급',
    purposes: ['풍경', '여행', '일상'],
    reason: '고해상도 APS-C 센서',
  },
  {
    name: 'OM System OM-1',
    level: '숙련',
    purposes: ['스포츠', '여행', '풍경'],
    reason: '마이크로포서드 렌즈 시스템',
  },
]

function EquipmentGuidePage({
  mode,
  onMove,
}: {
  mode: Mode
  onMove: (m: MenuId) => void
}) {
  const [owned] = useState(readOwned)

  const [id, setId] = useState(
    owned[0]?.id || ''
  )

  const [purpose, setPurpose] = useState('여행')
  const [level, setLevel] = useState('전체')
  const [search, setSearch] = useState('')
  const [count, setCount] = useState(24)

  const camera = owned.find((c) => c.id === id)

  const system = camera
    ? systemMap.get(norm(camera.name))
    : undefined

  const compatible = system
    ? lensList.filter(
        (l) =>
          l.mount === system.mount ||
          l.mount === system.cropMount
      )
    : []

  const filtered = compatible.filter((l) =>
    norm(l.brand + ' ' + l.name)
      .includes(norm(search))
  )

  const recs = system
    ? filtered
        .filter(
          (l) =>
            !(
              system.crop === 1 &&
              l.mount === system.cropMount
            )
        )
        .map((l) => ({
          ...l,
          score: evaluate(
            l.name,
            system.crop,
            purpose
          ),
        }))
        .filter((l) => l.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
    : []

  const recommended =
    mode === 'recommended-lenses'

  return (
    <section className="eg-page">
      <style>{`
        .eg-page {
          color: #f4ecdb;
          padding: 10px 0 32px;
          min-width: 0;
        }

        .eg-panel {
          padding: 24px;
          margin-bottom: 16px;
          border: 1px solid #403829;
          background: #1c1912;
          border-radius: 12px;
        }

        .eg-panel h2,
        .eg-panel h3 {
          color: #e8c98e;
          margin: 0 0 12px;
        }

        .eg-panel p,
        .eg-page small {
          color: #b7aa91;
          line-height: 1.6;
        }

        .eg-controls {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
          margin: 12px 0;
        }

        .eg-page button,
        .eg-page select,
        .eg-page input {
          font: inherit;
          font-size: 13px;
          padding: 10px 13px;
          border: 1px solid #594b34;
          border-radius: 7px;
          background: #252117;
          color: #e6d5b4;
          min-width: 0;
          max-width: 100%;
          color-scheme: dark;
        }

        .eg-page button {
          cursor: pointer;
          white-space: normal;
        }

        .eg-page button:hover,
        .eg-page button.eg-active {
          background: #c8a66b;
          color: #17140f;
        }

        .eg-list {
          display: grid;
          gap: 10px;
          grid-template-columns:
            repeat(
              auto-fit,
              minmax(min(100%, 240px), 1fr)
            );
        }

        .eg-card {
          padding: 16px;
          border: 1px solid #514633;
          border-radius: 9px;
          background: #252117;
          min-width: 0;
        }

        .eg-card h3 {
          font-size: 16px;
          overflow-wrap: anywhere;
        }

        .eg-card p {
          margin: 6px 0;
          font-size: 13px;
        }
      `}</style>

      {mode === 'camera-guide' ? (
        <>
          <div className="eg-panel">
            <h2>나에게 맞는 카메라 찾기</h2>

            <p>
              촬영 목적과 경험에 맞는
              카메라 후보를 확인하세요.
              가격 순위가 아닌 예시 모델 추천입니다.
            </p>

            <div className="eg-controls">
              <label>
                촬영 목적{' '}
                <select
                  value={purpose}
                  onChange={(e) =>
                    setPurpose(e.target.value)
                  }
                >
                  {[
                    '인물',
                    '풍경',
                    '여행',
                    '일상',
                    '야경',
                    '스포츠',
                    '영상',
                  ].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>

              <label>
                촬영 경험{' '}
                <select
                  value={level}
                  onChange={(e) =>
                    setLevel(e.target.value)
                  }
                >
                  {[
                    '전체',
                    '입문',
                    '중급',
                    '숙련',
                  ].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>

              <button
                onClick={() => onMove('camera')}
              >
                전체 카메라 보기
              </button>
            </div>
          </div>

          <div className="eg-list">
            {cameraChoices
              .filter(
                (c) =>
                  (
                    level === '전체' ||
                    c.level === level
                  ) &&
                  c.purposes.includes(purpose)
              )
              .map((c) => (
                <article
                  className="eg-card"
                  key={c.name}
                >
                  <h3>{c.name}</h3>
                  <p>{c.reason}</p>
                  <small>
                    {c.level} ·{' '}
                    {c.purposes.join(' / ')}
                  </small>
                </article>
              ))}
          </div>

          {!cameraChoices.some(
            (c) =>
              (
                level === '전체' ||
                c.level === level
              ) &&
              c.purposes.includes(purpose)
          ) && (
            <p>
              등록된 후보가 없습니다.
              경험 조건을 전체로 변경하거나
              전체 카메라에서 탐색하세요.
            </p>
          )}
        </>
      ) : (
        <>
          <div className="eg-panel">
            <h2>
              {recommended
                ? '기종별 맞춤 렌즈 추천'
                : '내 카메라 호환 렌즈'}
            </h2>

            <p>
              내 장비에 등록한 카메라의
              마운트를 기준으로 검색합니다.
            </p>

            <div className="eg-controls">
              <button
                onClick={() =>
                  onMove('my-equipment')
                }
              >
                내 장비 관리
              </button>

              <button
                onClick={() => onMove('lens')}
              >
                전체 렌즈 보기
              </button>
            </div>

            {owned.length > 0 ? (
              <div className="eg-controls">
                <label>
                  보유 카메라{' '}
                  <select
                    value={id}
                    onChange={(e) => {
                      setId(e.target.value)
                      setCount(24)
                      setSearch('')
                    }}
                  >
                    {owned.map((c) => (
                      <option
                        key={c.id}
                        value={c.id}
                      >
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            ) : (
              <p>
                먼저 내 장비에 카메라를
                등록해 주세요.
              </p>
            )}

            {camera && !system && (
              <p>
                이 모델의 마운트 정보가 아직
                등록되지 않았습니다.
                렌즈 일체형 또는 미지원 모델일 수
                있으며 임의로 추천하지 않습니다.
              </p>
            )}

            {system && (
              <>
                <p>
                  마운트: {system.mount}
                  {' · '}
                  환산 배율 약 {system.crop}배
                </p>

                <div className="eg-controls">
                  {recommended ? (
                    <label>
                      촬영 목적{' '}
                      <select
                        value={purpose}
                        onChange={(e) =>
                          setPurpose(e.target.value)
                        }
                      >
                        {purposes.map((p) => (
                          <option key={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : (
                    <label>
                      렌즈 검색{' '}
                      <input
                        value={search}
                        placeholder="모델명 검색"
                        onChange={(e) => {
                          setSearch(e.target.value)
                          setCount(24)
                        }}
                      />
                    </label>
                  )}
                </div>

                <small>
                  직접 장착 가능한 것으로 분류된
                  모델만 표시합니다. 어댑터와
                  미확인 마운트는 제외하며,
                  AF·펌웨어·세부 기능은
                  제조사에서 확인하세요.
                </small>
              </>
            )}
          </div>

          {system && (
            <div className="eg-panel">
              <h3>
                {recommended
                  ? '추천 TOP 5'
                  : '호환 후보'}
                {' ('}
                {recommended
                  ? recs.length
                  : filtered.length}
                개)
              </h3>

              <div className="eg-list">
                {(recommended
                  ? recs
                  : filtered.slice(0, count)
                ).map((l) => (
                  <article
                    className="eg-card"
                    key={l.brand + ':' + l.name}
                  >
                    <h3>
                      {l.brand} {l.name}
                    </h3>

                    <p>{l.mount}</p>

                    <small>
                      {system.crop === 1 &&
                      l.mount === system.cropMount
                        ? '직접 장착 · 크롭 촬영 필요'
                        : '직접 장착 후보'}
                    </small>

                    {recommended && (
                      <p>
                        {purpose} 촬영에 적합한
                        환산 초점거리 및 조리개 조건
                      </p>
                    )}
                  </article>
                ))}
              </div>

              {(recommended
                ? recs.length
                : filtered.length
              ) === 0 && (
                <p>
                  조건에 맞는 등록 렌즈가
                  없습니다.
                </p>
              )}

              {!recommended &&
                filtered.length > count && (
                  <button
                    style={{ marginTop: 12 }}
                    onClick={() =>
                      setCount((v) => v + 24)
                    }
                  >
                    더 보기
                  </button>
                )}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default EquipmentGuidePage
