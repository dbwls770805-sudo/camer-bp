
import EquipmentBudget from './EquipmentBudget'
import { useState } from 'react'
import type { MenuId } from '../App'

type Camera = {
  id: string
  name: string
  purchaseDate: string
  brand?: string
  type?: string
}

const STORAGE_KEY = 'photoshoot-my-gear-v1'

const catalog = `
Canon;캐논;EOS R1|EOS R3|EOS R5|EOS R5 Mark II|EOS R6|EOS R6 Mark II|EOS R7|EOS R8|EOS R10|EOS R50|EOS R100|EOS R|EOS RP|EOS M50|EOS M6 Mark II|EOS 5D Mark IV|EOS 6D Mark II|EOS 90D|EOS 80D|EOS 70D|EOS 850D|EOS 800D|EOS 250D|EOS 200D|EOS-1D X Mark III|PowerShot G7 X Mark III|PowerShot G5 X Mark II|PowerShot SX70 HS|PowerShot G1 X Mark III|AE-1|AE-1 Program|A-1|AV-1|AT-1|AL-1|F-1|New F-1|FTb|FT QL|T50|T60|T70|T90|EOS-1|EOS-1N|EOS-1V|EOS 3|EOS 5|EOS 30|EOS 33|EOS 50|EOS 100|EOS 300|EOS 300V|EOS 500|EOS 650|EOS 620|EOS 10|Canonet QL17 GIII|Canonet QL19|Canonet 28|P|7|7s|Sure Shot|Autoboy 2|Autoboy Luna|Autoboy S|Sure Shot Supreme|Prima Mini
Sony;소니;α1|α9|α9 II|α9 III|α7|α7 II|α7 III|α7 IV|α7R III|α7R IV|α7R V|α7S II|α7S III|α7C|α7C II|α7CR|α6000|α6100|α6300|α6400|α6500|α6600|α6700|ZV-E10|ZV-E1|ZV-1|Cyber-shot DSC-RX100|Cyber-shot DSC-RX10|Cyber-shot DSC-RX1|α99 II
Nikon;니콘;Z9|Z8|Z7|Z7II|Z6|Z6II|Z6III|Z5|Z50|Z50II|Z30|Z fc|Z f|D6|D5|D850|D810|D780|D750|D500|D7500|D7200|D5600|D3500|Coolpix P1000|Coolpix P950|Coolpix A|F|F2|F3|FM|FM2|FM3A|FE|FE2|FA|EM|FG|FG-20|Nikkormat FT2|Nikkormat FT3|F4|F5|F6|F100|F90|F90X|F80|F75|F65|F60|F50|F70|F801|35Ti|28Ti|L35AF|L35AF2|L35AD|Lite Touch Zoom 70W
Fujifilm;후지필름;X-T1|X-T2|X-T3|X-T4|X-T5|X-T20|X-T30|X-T50|X-H1|X-H2|X-H2S|X-S10|X-S20|X-E3|X-E4|X-Pro2|X-Pro3|X100|X100F|X100V|X100VI|GFX 50S|GFX 50R|GFX 100|GFX100S|GFX100 II|ST605|ST701|ST801|ST901|AX-1|AX-3|AX-5|Klasse|Klasse W|Klasse S|Tiara|Tiara II|Natura Classica|Natura S|GW690|GW690 II|GW690 III|GS645|GS645S|GS645W|G690|GF670|GA645|GA645i|GA645Zi|Instax Mini 7S|Instax Mini 8|Instax Mini 9|Instax Mini 11|Instax Mini 12|Instax Mini 40|Instax Mini 90|Instax Mini 99|Instax Square SQ1|Instax Square SQ6|Instax Square SQ40|Instax Wide 100|Instax Wide 200|Instax Wide 210|Instax Wide 300|Instax Wide 400
Leica;라이카;M8|M9|M10|M11|Q|Q2|Q3|SL|SL2|SL3|CL (digital)|TL2|D-Lux|X1|X2|M1|M2|M3|M4|M4-2|M4-P|M5|M6|M7|MP|M-A|CL|IIIf|IIIg|R3|R4|R5|R6|R6.2|R7|R8|R9|Leicaflex SL|Leicaflex SL2|Minilux|CM|C1|C2|C3|Sofort|Sofort 2
Panasonic;파나소닉 루믹스;Lumix DC-S1|Lumix DC-S1R|Lumix DC-S1H|Lumix DC-S5|Lumix DC-S5II|Lumix DC-G9|Lumix DC-G9 II|Lumix DC-GH5|Lumix DC-GH6|Lumix DC-GH7|Lumix DMC-G7|Lumix DMC-GX85|Lumix DC-GX9|Lumix DMC-LX100|Lumix DMC-FZ1000
OM System;OM 시스템;OM-1|OM-1 Mark II|OM-5
Olympus;올림푸스;OM-D E-M1|OM-D E-M1 Mark II|OM-D E-M1 Mark III|OM-D E-M1X|OM-D E-M5|OM-D E-M5 Mark II|OM-D E-M5 Mark III|OM-D E-M10|OM-D E-M10 Mark IV|PEN E-P7|PEN-F (digital camera)|Tough TG-6|OM-1|OM-1N|OM-2|OM-2N|OM-3|OM-3Ti|OM-4|OM-4Ti|OM-10|OM-20|OM-30|OM-40|Mju I|Mju II|Mju Zoom 105|Mju Zoom 115|Mju Zoom 140|AF-1|AF-10|AF-10 Super|Pen F|Pen FT|Pen FV|Pen EE|Pen EE-2|Pen EE-3|XA|35 RC|35 SP
Pentax;펜탁스;K-1|K-1 II|K-3|K-3 II|K-3 III|K-70|K-50|K-30|KP|K-5|K-7|645D|645Z|Q|Q7|K1000|K2|KM|KX|MX|ME|ME Super|LX|Super A|Program A|Spotmatic|Spotmatic F|MZ-3|MZ-5|MZ-6|MZ-S|Z-1|Z-1P|17|67|67 II|645|645N|645N II|Auto 110|Auto 110 Super
Hasselblad;핫셀블라드;X1D|X1D II 50C|X2D 100C|H6D|907X|500C|500C/M|501C|501CM|503CX|503CW|555ELD|2000FC|203FE|205FCC|XPan|XPan II
Ricoh;리코;GR Digital|GR (digital camera)|GR II|GR III|GR IIIx|GXR|GX200|Theta|GR1|GR1s|GR1v|GR21|R1|R1s|FF-3 AF|FF-9|XR-1|XR-2|XR-7|XR-10|KR-5|KR-10
Sigma;시그마;fp|fp L|SD1|SD14|SD15|sd Quattro|DP1|DP2|DP3 Merrill
Samsung;삼성;NX1|NX10|NX11|NX20|NX100|NX200|NX300|NX500|NX mini|Galaxy Camera|EX2F
Casio;카시오;Exilim EX-F1|Exilim EX-FH20|Exilim EX-Z1000|Exilim EX-Z1200|Exilim EX-ZR100|Exilim EX-TR100
Minolta;미놀타;X-700|X-500|X-300|XG-M|XG-1|XG-7|XD-7|XD-11|SRT 101|SRT 102|SRT 201|SRT 303|Maxxum 7000|Maxxum 9000|Dynax 5|Dynax 7|Dynax 9|Dynax 600si|TC-1|Hi-Matic AF2|AF-C|Riva Zoom 70|110 Zoom SLR|110 Zoom SLR Mark II
Contax;콘탁스;RTS|RTS II|RTS III|139 Quartz|137 MA|159 MM|167 MT|S2|RX|AX|Aria|ST|G1|G2|T2|T3|TVS|TVS II|TVS III
Kodak;코닥;DCS 100|DCS 420|DCS 460|DCS 520|DCS 760|DCS Pro 14n|DCS Pro SLR/n|EasyShare Z990|EasyShare P880|EasyShare Z1012 IS|M35|M38|Ultra F9|Ektar H35|Ektar H35N|Retina IIa|Retina IIIc|Retinette|Pocket Instamatic 20|Pocket Instamatic 40|Pocket Instamatic 60|Instamatic 100|Instamatic 104|Instamatic 500
Yashica;야시카;FX-3|FX-3 Super 2000|FX-7|FX-D|FR|FR I|FR II|Electro 35|Electro 35 GSN|Electro 35 GTN|Minister D|T3|T4|T5|T4 Super|Mat-124|Mat-124G|Yashica A|Yashica D
Konica;코니카;Hexar AF|Big Mini BM-201|Big Mini BM-301|Big Mini F|Hexar RF|Auto S2|Auto S3|Autoreflex T|Autoreflex T3|Autoreflex TC|Autoreflex T4|FS-1|FT-1
Mamiya;마미야;RB67|RB67 Pro S|RB67 Pro SD|RZ67|RZ67 Pro II|M645|645 1000S|645 Super|645 Pro|645 Pro TL|6|7|7 II|C220|C330|C330f|C330s
Rollei;롤라이;Rolleiflex 2.8F|Rolleiflex 3.5F|Rolleiflex 2.8GX|Rolleicord V|Rolleicord Vb|35|35 S|35 T|35 SE|35 TE
Bronica;브로니카;ETR|ETRS|ETRSi|SQ|SQ-A|SQ-Ai|GS-1|S2|S2A
Polaroid;폴라로이드;SX-70|SX-70 Model 2|SX-70 Sonar|Sun 600|Sun 660|OneStep 600|Impulse AF|SLR 680|SLR 690|Now|Now+|OneStep 2|OneStep+|I-2|Go|Go Generation 2
Lomography;로모그래피;LC-A|LC-A+|LC-Wide|Sprocket Rocket|Diana Mini|Simple Use|La Sardina|LomoApparat|Diana F+|Lubitel 166+|LC-A 120|Lomomatic 110|Diana Baby 110|Fisheye Baby 110|Lomo Instant|Lomo Instant Automat|Lomo Instant Automat Glass|Lomo Instant Wide
Voigtländer;보이그랜더;Bessa R|Bessa R2|Bessa R2A|Bessa R2M|Bessa R3A|Bessa R3M|Bessa R4A|Bessa R4M
Holga;홀가;120N|120FN|120GN|120GCFN|135|135BC
Agfa;아그파;Optima 1035|Optima 1535|Silette|Super Silette|Isolette I|Isolette II|Isolette III|Super Isolette
Kiev;키예프;Kiev 4|Kiev 4A|Kiev 4M|Kiev 60|Kiev 88
Zenit;제니트;Zenit E|Zenit EM|Zenit TTL|Zenit 11|Zenit 12XP|Zenit 122
Cosina;코시나;CT-1|CT-1A|CT-1 Super|CT-10|C1|C2|C3
`

const models = catalog
  .trim()
  .split(/\r?\n/)
  .flatMap((line) => {
    const [
      brand = '',
      korean = '',
      names = '',
    ] = line.split(';')

    return names
      .split('|')
      .filter(Boolean)
      .map((name) => ({
        name: name.toLowerCase().startsWith(
          brand.toLowerCase() + ' '
        )
          ? name
          : `${brand} ${name}`,
        brand,
        korean,
      }))
  })

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/α/g, 'a')
    .replace(/[^a-z0-9가-힣]/g, '')
}

function readCameras(): Camera[] {
  try {
    const data = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    if (!Array.isArray(data)) return []

    return data.filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.purchaseDate === 'string'
    )
  } catch {
    return []
  }
}

function SettingsPage(
  _props: { onMove: (menu: MenuId) => void }
) {
  const [cameras, setCameras] =
    useState<Camera[]>(readCameras)

  const [query, setQuery] = useState('')
  const [purchaseDate, setPurchaseDate] = useState('')
  const [notice, setNotice] = useState('')

  const [selected, setSelected] =
    useState<(typeof models)[number] | null>(null)

  const keywords = query
    .trim()
    .split(/\s+/)
    .map(normalize)
    .filter(Boolean)

  const results = keywords.length
    ? models
        .filter((model) => {
          const text = normalize(
            `${model.name} ${model.korean}`
          )

          return keywords.every(
            (keyword) => text.includes(keyword)
          )
        })
        .slice(0, 50)
    : []

  function save(next: Camera[]) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next)
      )

      setCameras(next)
      return true
    } catch {
      setNotice('장비 정보를 저장하지 못했습니다.')
      return false
    }
  }

  function addCamera() {
    const name = selected?.name || query.trim()

    if (!name) {
      setNotice('카메라 이름을 입력해 주세요.')
      return
    }

    const camera: Camera = {
      id:
        typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`,
      name,
      brand: selected?.brand || '',
      purchaseDate,
    }

    if (save([camera, ...cameras])) {
      setNotice(`${name} 등록 완료`)
      setQuery('')
      setPurchaseDate('')
      setSelected(null)
    }
  }

  function removeCamera(camera: Camera) {
    if (
      !window.confirm(
        `${camera.name}을(를) 삭제하시겠습니까?`
      )
    ) return

    if (
      save(
        cameras.filter(
          (item) => item.id !== camera.id
        )
      )
    ) {
      setNotice(`${camera.name} 삭제 완료`)
    }
  }

  function updateDate(id: string, date: string) {
    const next = cameras.map((camera) =>
      camera.id === id
        ? { ...camera, purchaseDate: date }
        : camera
    )

    if (save(next)) {
      setNotice('구매 날짜가 수정되었습니다.')
    }
  }

  return (
    <section className="ps-settings">
      <style>{`
        .ps-settings {
          width: 100%;
          padding: 10px 0 40px;
          color: #f4ecdb;
        }

        .ps-settings * {
          box-sizing: border-box;
        }

        .ps-settings-hero {
          padding: 28px;
          border: 1px solid #403829;
          border-radius: 12px;
          background: linear-gradient(
            135deg, #2e2619, #17140f
          );
          margin-bottom: 20px;
        }

        .ps-settings-hero small {
          color: #c9a86a;
          font-size: 11px;
          letter-spacing: 3px;
        }

        .ps-settings-hero h2 {
          color: #f4ecdb;
          margin: 14px 0;
          font-size: 28px;
        }

        .ps-settings-hero p {
          color: #aaa18f;
          font-size: 13px;
          line-height: 1.8;
        }

        .ps-settings-panel {
          background: #1c1912;
          border: 1px solid #403829;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 20px;
        }

        .ps-settings-panel h3 {
          color: #e8c98e;
          font-size: 18px;
          margin: 0 0 20px;
        }

        .ps-settings .ps-settings-form {
          display: grid;
          grid-template-columns:
            minmax(0, 1fr) 180px 140px;
          gap: 12px;
          align-items: end;
        }

        .ps-settings-field {
          min-width: 0;
        }

        .ps-settings label {
          display: block;
          color: #b7aa91;
          font-size: 12px;
          margin-bottom: 8px;
        }

        .ps-settings input {
          width: 100%;
          min-width: 0;
          height: 44px;
          min-height: 44px;
          padding: 10px 12px;
          background: #15130e;
          color: #f5eddb;
          border: 1px solid #514633;
          border-radius: 8px;
          font-family: inherit;
          font-size: 13px;
          outline: none;
          color-scheme: dark;
          box-sizing: border-box;
        }

        .ps-settings input:focus {
          border-color: #c8a66b;
        }

        .ps-settings button {
          padding: 12px 16px;
          border: 1px solid #594b34;
          background: #282217;
          color: #e6d5b4;
          border-radius: 8px;
          font-family: inherit;
          cursor: pointer;
        }

        .ps-settings button:hover {
          border-color: #d4ad6b;
          background: #393020;
        }

        /* 장비 추가 버튼 */

        .ps-settings button.ps-settings-add {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 44px !important;
          min-height: 44px !important;
          max-height: 44px !important;
          padding: 0 12px !important;
          background: #c8a66b;
          color: #17140f;
          border: 1px solid #c8a66b;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          line-height: 1;
          white-space: nowrap;
          word-break: keep-all;
        }

        .ps-settings button.ps-settings-add:hover {
          background: #e4c58b;
        }

        .ps-settings button.ps-settings-add:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .ps-settings-results {
          margin-top: 12px;
          max-height: 320px;
          overflow-y: auto;
          border: 1px solid #514633;
          border-radius: 8px;
        }

        .ps-settings button.ps-settings-result {
          display: flex;
          justify-content: space-between;
          width: 100%;
          border: 0;
          border-bottom: 1px solid #403829;
          border-radius: 0;
          background: #211d15;
          padding: 15px;
          text-align: left;
        }

        .ps-settings button.ps-settings-result:hover {
          background: #393020;
        }

        .ps-settings-notice {
          color: #e6cb97;
          padding: 14px;
          border: 1px solid #55452b;
          background: #302719;
          border-radius: 8px;
          font-size: 13px;
          margin-bottom: 20px;
        }

        .ps-settings-hint {
          color: #a99a7d;
          font-size: 12px;
          line-height: 1.8;
          margin-top: 12px;
        }

        .ps-settings-list {
          display: grid;
          gap: 12px;
        }

        /* 보유 장비 카드 */

        .ps-settings .ps-settings-camera {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 18px;
          padding-right: 68px;
          border: 1px solid #403829;
          border-radius: 10px;
          background: #211d15;
          min-width: 0;
        }

        .ps-settings .ps-settings-icon {
          flex: 0 0 56px;
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #30291b;
          border: 1px solid #6b5735;
          border-radius: 10px;
          color: #d7b578;
        }

        .ps-settings-camera-info {
          flex: 1;
          min-width: 0;
        }

        .ps-settings-camera-info h4 {
          color: #f4ecdb;
          font-size: 17px;
          margin: 0 0 7px;
          overflow-wrap: anywhere;
        }

        .ps-settings-camera-info small {
          color: #b7aa91;
          font-size: 12px;
        }

        /* 작은 구매 날짜 입력창 */

        .ps-settings .ps-settings-date {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          width: 150px;
          max-width: 100%;
          margin-top: 12px;
        }

        .ps-settings .ps-settings-date label {
          font-size: 11px;
          margin-bottom: 6px;
          color: #b7aa91;
        }

        .ps-settings .ps-settings-date input {
          display: block;
          width: 150px !important;
          max-width: 100%;
          height: 34px !important;
          min-height: 34px !important;
          padding: 5px 8px !important;
          font-size: 12px;
          border: 1px solid #514633;
          border-radius: 7px;
          background: #15130e;
          color: #f5eddb;
          color-scheme: dark;
        }

        /* 오른쪽 상단 휴지통 버튼 */

        .ps-settings button.ps-settings-delete {
          position: absolute;
          top: 16px;
          right: 16px;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 34px !important;
          min-width: 34px !important;
          max-width: 34px !important;
          height: 34px !important;
          min-height: 34px !important;
          max-height: 34px !important;
          padding: 0 !important;
          margin: 0;
          border: 1px solid #69443c;
          border-radius: 7px;
          background: #32221d;
          color: #e6a29a;
          cursor: pointer;
        }

        .ps-settings button.ps-settings-delete:hover {
          background: #4c2b24;
          border-color: #ba7564;
        }

        .ps-settings-delete svg {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
          pointer-events: none;
        }

        .ps-settings-empty {
          text-align: center;
          color: #a99a7d;
          border: 1px dashed #514633;
          border-radius: 10px;
          padding: 50px 20px;
          font-size: 14px;
        }

        @media (max-width: 850px) {
          .ps-settings .ps-settings-form {
            grid-template-columns:
              minmax(0, 1fr) 140px;
          }

          .ps-settings-search-field {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 550px) {
          .ps-settings-panel,
          .ps-settings-hero {
            padding: 16px;
          }

          .ps-settings .ps-settings-form {
            grid-template-columns: 1fr;
          }

          .ps-settings .ps-settings-camera {
            padding: 14px;
            padding-right: 56px;
            gap: 10px;
          }

          .ps-settings .ps-settings-icon {
            flex-basis: 40px;
            width: 40px;
            height: 40px;
          }

          .ps-settings-camera-info h4 {
            font-size: 15px;
          }

          .ps-settings button.ps-settings-delete {
            top: 12px;
            right: 12px;
          }
        }
      `}</style>

      <div className="ps-settings-hero">
        <small>PREFERENCES / MY COLLECTION</small>
        <h2>내 장비 관리</h2>
        <p>
          내가 보유한 카메라와 구매 날짜를
          한곳에서 관리하세요.
        </p>
      </div>

      <div className="ps-settings-panel">
        <h3>+ 카메라 등록</h3>

        <div className="ps-settings-form">
          <div className="ps-settings-field ps-settings-search-field">
            <label htmlFor="settings-camera-search">
              카메라 모델 검색
            </label>

            <input
              id="settings-camera-search"
              placeholder="예: 니콘 FM2, Sony A7 IV"
              value={query}
              autoComplete="off"
              onChange={(event) => {
                setQuery(event.target.value)
                setSelected(null)
                setNotice('')
              }}
            />
          </div>

          <div className="ps-settings-field">
            <label htmlFor="settings-purchase-date">
              구매 날짜
            </label>

            <input
              id="settings-purchase-date"
              type="date"
              value={purchaseDate}
              onChange={(event) =>
                setPurchaseDate(event.target.value)
              }
            />
          </div>

          <button
            type="button"
            className="ps-settings-add"
            disabled={!query.trim()}
            onClick={addCamera}
          >
            + 장비 추가
          </button>
        </div>

        {query.trim() && !selected && (
          results.length > 0 ? (
            <div className="ps-settings-results">
              {results.map((model, index) => (
                <button
                  type="button"
                  className="ps-settings-result"
                  key={`${model.name}-${index}`}
                  onClick={() => {
                    setSelected(model)
                    setQuery(model.name)
                  }}
                >
                  <span>{model.name}</span>
                  <span>+</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="ps-settings-hint">
              검색 결과가 없습니다.
              입력한 모델명으로 직접 추가할 수 있습니다.
            </p>
          )
        )}

        {selected && (
          <p className="ps-settings-hint">
            ✓ 선택한 카메라: {selected.name}
          </p>
        )}

        <p className="ps-settings-hint">
          디지털카메라와 필름카메라 모델을 검색할 수
          있습니다. 구매일은 등록 후에도 수정할 수
          있습니다.
        </p>
      </div>

      {notice && (
        <div
          className="ps-settings-notice"
          role="status"
        >
          {notice}
        </div>
      )}

      <div className="ps-settings-panel">
        <h3>내 보유 장비 ({cameras.length}대)</h3>

        {cameras.length === 0 ? (
          <div className="ps-settings-empty">
            등록된 카메라가 없습니다.
            <p>위 검색창에서 카메라를 추가해 주세요.</p>
          </div>
        ) : (
          <div className="ps-settings-list">
            {cameras.map((camera) => (
              <article
                className="ps-settings-camera"
                key={camera.id}
              >
                <div className="ps-settings-icon">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </div>

                <div className="ps-settings-camera-info">
                  <h4>{camera.name}</h4>

                  <small>
                    {camera.brand || '보유 카메라'}
                  </small>

                  <div className="ps-settings-date">
                    <label htmlFor={`date-${camera.id}`}>
                      구매 날짜
                    </label>

                    <input
                      id={`date-${camera.id}`}
                      type="date"
                      value={camera.purchaseDate}
                      onChange={(event) =>
                        updateDate(
                          camera.id,
                          event.target.value
                        )
                      }
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="ps-settings-delete"
                  title="장비 삭제"
                  aria-label={`${camera.name} 삭제`}
                  onClick={() => removeCamera(camera)}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M5 6l1 14h12l1-14" />
                    <path d="M10 10v6" />
                    <path d="M14 10v6" />
                  </svg>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      <p className="ps-settings-hint">
        장비 정보는 현재 브라우저에 자동 저장됩니다.
        새로고침 후에도 유지되며, 브라우저 데이터를
        삭제하면 기록이 사라질 수 있습니다.
      </p>
         <EquipmentBudget cameraModels={models} />
    </section>
  )
}

export default SettingsPage