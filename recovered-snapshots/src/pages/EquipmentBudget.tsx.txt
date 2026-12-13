
import { useState } from 'react'

type Product = {
  name: string
  category: string
  price: number | null
  source?: string
}

type CartItem = Product & {
  id: string
  quantity: number
}

type CameraModel = {
  name: string
  korean?: string
  brand?: string
}

const STORAGE_KEY = 'photoshoot-budget-cart-v1'
const BUDGET_KEY = 'photoshoot-budget-limit-v1'

const canonJune =
  'https://estore.kr.canon/customer/notice/detail/436415'

const canonJanuary =
  'https://kr.canon/company/notice/detail/436055'

// 제조사 공식 공지 기준 참고 가격

const preset: Product[] = [
  { name: 'Canon EOS R8', category: '카메라', price: 1949000, source: canonJune },
  { name: 'Canon EOS R50', category: '카메라', price: 1049000, source: canonJune },
  { name: 'Canon EOS R10', category: '카메라', price: 1179000, source: canonJune },
  { name: 'Canon EOS R7', category: '카메라', price: 1889000, source: canonJune },
  { name: 'Canon EOS RP', category: '카메라', price: 1289000, source: canonJune },
  { name: 'Canon EOS R6 Mark II', category: '카메라', price: 2799000, source: canonJune },
  { name: 'Canon EOS R6 Mark III', category: '카메라', price: 3549000, source: canonJune },
  { name: 'Canon EOS R5 Mark II', category: '카메라', price: 5559000, source: canonJune },
  { name: 'Canon EOS R1', category: '카메라', price: 8899000, source: canonJune },
  { name: 'Canon PowerShot G7 X Mark III', category: '카메라', price: 1229000, source: canonJune },

  { name: 'Canon RF 50mm F1.8 STM', category: '렌즈', price: 302000, source: canonJanuary },
  { name: 'Canon RF 35mm F1.8 Macro IS STM', category: '렌즈', price: 809000, source: canonJanuary },
  { name: 'Canon RF 85mm F2 Macro IS STM', category: '렌즈', price: 839000, source: canonJune },
  { name: 'Canon RF 50mm F1.2 L USM', category: '렌즈', price: 3199000, source: canonJune },
  { name: 'Canon RF 24-70mm F2.8 L IS USM', category: '렌즈', price: 3299000, source: canonJune },
  { name: 'Canon RF 24-105mm F4 L IS USM', category: '렌즈', price: 1759000, source: canonJune },
  { name: 'Canon RF 28-70mm F2 L USM', category: '렌즈', price: 4159000, source: canonJune },
  { name: 'Canon RF 100-400mm F5.6-8 IS USM', category: '렌즈', price: 1099000, source: canonJune },
  { name: 'Canon RF 15-35mm F2.8 L IS USM', category: '렌즈', price: 3209000, source: canonJune },
  { name: 'Canon RF 135mm F1.8 L IS USM', category: '렌즈', price: 2899000, source: canonJune },
]

// 추가 검색 가능한 렌즈 및 액세서리

const extraProducts: Product[] = [
  ...[
    'Canon RF 16mm F2.8 STM',
    'Canon RF 24mm F1.8 Macro IS STM',
    'Canon RF 28mm F2.8 STM',
    'Canon RF 24-105mm F4-7.1 IS STM',
    'Canon RF 70-200mm F2.8 L IS USM',
    'Canon RF 70-200mm F4 L IS USM',
    'Canon RF 100-500mm F4.5-7.1 L IS USM',
    'Canon RF-S 18-150mm',
    'Sony FE 50mm F1.8',
    'Sony FE 35mm F1.8',
    'Sony FE 85mm F1.8',
    'Sony FE 24-70mm F2.8 GM II',
    'Sony FE 70-200mm F2.8 GM OSS II',
    'Sony FE 20mm F1.8 G',
    'Sony FE 24-105mm F4 G OSS',
    'Nikon NIKKOR Z 40mm F2',
    'Nikon NIKKOR Z 50mm F1.8 S',
    'Nikon NIKKOR Z 85mm F1.8 S',
    'Nikon NIKKOR Z 24-70mm F2.8 S',
    'Nikon NIKKOR Z 24-120mm F4 S',
    'Fujifilm XF 35mm F1.4 R',
    'Fujifilm XF 23mm F2 R WR',
    'Fujifilm XF 56mm F1.2 R WR',
    'Fujifilm XF 16-55mm F2.8',
    'Sigma 18-50mm F2.8 DC DN',
    'Sigma 24-70mm F2.8 DG DN II',
    'Tamron 28-75mm F2.8 G2',
    'Tamron 35-150mm F2-2.8',
  ].map(name => ({
    name,
    category: '렌즈',
    price: null,
  })),

  ...[
    'SD 메모리카드 64GB',
    'SD 메모리카드 128GB',
    'SD 메모리카드 256GB',
    'CFexpress 메모리카드',
    '카메라 삼각대',
    '카메라 가방',
    '카메라 스트랩',
    '추가 배터리',
    '배터리 충전기',
    'ND 필터',
    'CPL 필터',
    'UV 필터',
    '외장 플래시',
    '카메라 짐벌',
    '렌즈 청소 키트',
    '마운트 어댑터',
  ].map(name => ({
    name,
    category: '액세서리',
    price: null,
  })),

  ...[
    'Kodak Gold 200',
    'Kodak Portra 400',
    'Kodak Ultramax 400',
    'Kodak ColorPlus 200',
    'Kodak Ektar 100',
    'Fujifilm 400',
    'Ilford HP5 Plus 400',
    'Ilford FP4 Plus 125',
    'Cinestill 800T',
    'Cinestill 400D',
  ].map(name => ({
    name,
    category: '필름',
    price: null,
  })),
]

const money = (n: number) =>
  n.toLocaleString('ko-KR') + '원'

const normalize = (s: string) =>
  s.toLowerCase()
    .replace(/α/g, 'a')
    .replace(/[^a-z0-9가-힣]/g, '')

function readCart(): CartItem[] {
  try {
    const data = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    if (!Array.isArray(data)) return []

    return data.filter(item =>
      item &&
      typeof item.id === 'string' &&
      typeof item.name === 'string' &&
      typeof item.category === 'string' &&
      (
        item.price === null ||
        (
          Number.isFinite(item.price) &&
          item.price >= 0
        )
      ) &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1
    )
  } catch {
    return []
  }
}

function readBudget() {
  try {
    return localStorage.getItem(BUDGET_KEY) || '3000000'
  } catch {
    return '3000000'
  }
}

function EquipmentBudget({
  cameraModels = [],
}: {
  cameraModels?: CameraModel[]
}) {
  const [cart, setCart] =
    useState<CartItem[]>(readCart)

  const [budget, setBudget] =
    useState(readBudget)

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('전체')
  const [directCategory, setDirectCategory] =
    useState('카메라')

  const [notice, setNotice] = useState('')

  // 기존 내 장비의 카메라 검색 목록 활용

  const allProducts = new Map<
    string,
    Product & { korean?: string }
  >()

  for (const camera of cameraModels) {
    allProducts.set(normalize(camera.name), {
      name: camera.name,
      category: '카메라',
      price: null,
      korean: camera.korean,
    })
  }

  for (const product of [...extraProducts, ...preset]) {
    const key = normalize(product.name)

    allProducts.set(key, {
      ...allProducts.get(key),
      ...product,
    })
  }

  const keywords = query.trim()
    .split(/\s+/)
    .map(normalize)
    .filter(Boolean)

  const results = Array.from(allProducts.values())
    .filter(product => {
      const matchesCategory =
        category === '전체' ||
        category === product.category

      const text = normalize(
        product.name + ' ' + (product.korean || '')
      )

      return matchesCategory &&
        keywords.every(word => text.includes(word))
    })
    .sort((a, b) =>
      Number(b.price !== null) -
      Number(a.price !== null)
    )
    .slice(0, query.trim() ? 30 : 8)

  const total = cart.reduce(
    (sum, item) =>
      sum + (item.price ?? 0) * item.quantity,
    0
  )

  const missing = cart.filter(
    item => item.price === null
  ).length

  const quantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  const budgetAmount = Number(budget) || 0
  const remaining = budgetAmount - total

  function save(next: CartItem[]) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next)
      )

      setCart(next)
      return true
    } catch {
      setNotice('장바구니 저장에 실패했습니다.')
      return false
    }
  }

  function addProduct(product: Product) {
    const existing = cart.find(item =>
      normalize(item.name) === normalize(product.name) &&
      item.category === product.category
    )

    if (existing) {
      if (existing.quantity >= 999) return

      save(cart.map(item =>
        item.id === existing.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))

      return
    }

    const item: CartItem = {
      ...product,
      id: typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
      quantity: 1,
    }

    if (save([...cart, item])) {
      setNotice(`${product.name} 장바구니 추가 완료`)
    }
  }

  function changeQuantity(
    id: string,
    amount: number
  ) {
    save(cart.map(item =>
      item.id === id
        ? {
            ...item,
            quantity: Math.max(
              1,
              Math.min(999, item.quantity + amount)
            ),
          }
        : item
    ))
  }

  function changePrice(id: string, value: string) {
    const price = value === '' ? null : Number(value)

    if (
      price !== null &&
      (
        !Number.isSafeInteger(price) ||
        price < 0 ||
        price > 1000000000
      )
    ) return

    save(cart.map(item =>
      item.id === id
        ? { ...item, price, source: undefined }
        : item
    ))
  }

  function removeItem(id: string) {
    save(cart.filter(item => item.id !== id))
  }

  function changeBudget(value: string) {
    setBudget(value)

    try {
      localStorage.setItem(BUDGET_KEY, value)
    } catch {
      setNotice('예산을 저장하지 못했습니다.')
    }
  }

  function clearCart() {
    if (
      window.confirm('장바구니를 모두 비울까요?')
    ) {
      save([])
    }
  }

  function priceSearch(name: string) {
    return 'https://www.google.com/search?q=' +
      encodeURIComponent(name + ' 국내 판매 가격')
  }

  return (
    <section className="eb-page">
      <style>{`
        .eb-page {
          width: 100%;
          min-width: 0;
          color: #f4ecdb;
          margin: 20px 0;
        }

        .eb-page * {
          box-sizing: border-box;
        }

        .eb-page .eb-panel {
          padding: 24px;
          margin-bottom: 16px;
          border: 1px solid #403829;
          border-radius: 12px;
          background: #1c1912;
          min-width: 0;
        }

        .eb-page .eb-title {
          color: #e8c98e;
          margin: 8px 0 14px;
          font-size: 25px;
        }

        .eb-page h3 {
          color: #e8c98e;
          margin: 0 0 16px;
          font-size: 17px;
        }

        .eb-page p,
        .eb-page small {
          color: #b7aa91;
          font-size: 12px;
          line-height: 1.7;
        }

        .eb-page input,
        .eb-page select {
          width: 100%;
          min-width: 0;
          height: 40px !important;
          min-height: 40px !important;
          padding: 8px 10px !important;
          border: 1px solid #514633;
          border-radius: 7px;
          background: #15130e;
          color: #f4ecdb;
          font-size: 13px;
          color-scheme: dark;
        }

        .eb-page button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: auto;
          min-width: 0;
          min-height: 34px;
          padding: 8px 12px;
          border: 1px solid #594b34;
          border-radius: 7px;
          background: #282217;
          color: #e6d5b4;
          font-size: 12px;
          white-space: nowrap;
          cursor: pointer;
        }

        .eb-page button:hover {
          background: #4a3b24;
        }

        .eb-page button:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        .eb-page button.eb-active,
        .eb-page button.eb-primary {
          background: #c8a66b;
          color: #17140f;
          border-color: #c8a66b;
          font-weight: 700;
        }

        .eb-page .eb-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 14px 0;
        }

        .eb-page .eb-results {
          display: grid;
          gap: 8px;
          max-height: 440px;
          overflow-y: auto;
          margin-top: 14px;
        }

        .eb-page .eb-result {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          border: 1px solid #403829;
          border-radius: 8px;
          padding: 12px;
          background: #211d15;
        }

        .eb-page .eb-info {
          flex: 1;
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .eb-page .eb-info strong {
          display: block;
          margin: 4px 0;
          font-size: 14px;
        }

        .eb-page .eb-info a {
          color: #c8a66b;
          font-size: 11px;
        }

        .eb-page .eb-direct {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 14px;
        }

        .eb-page .eb-direct select {
          width: 130px;
        }

        .eb-page .eb-cart-item {
          position: relative;
          padding: 18px 58px 18px 18px;
          margin: 10px 0;
          background: #211d15;
          border: 1px solid #403829;
          border-radius: 9px;
        }

        .eb-page .eb-cart-item h4 {
          color: #f4ecdb;
          font-size: 16px;
          margin: 6px 0 12px;
          overflow-wrap: anywhere;
        }

        .eb-page .eb-cart-controls {
          display: flex;
          align-items: end;
          flex-wrap: wrap;
          gap: 14px;
        }

        .eb-page .eb-price-field {
          width: 160px;
          max-width: 100%;
        }

        .eb-page label {
          display: block;
          margin-bottom: 6px;
          color: #b7aa91;
          font-size: 11px;
        }

        .eb-page .eb-quantity {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .eb-page .eb-quantity button {
          width: 34px;
          height: 34px;
          min-height: 34px;
          padding: 0;
        }

        .eb-page button.eb-delete {
          position: absolute;
          right: 12px;
          top: 12px;
          width: 34px !important;
          height: 34px !important;
          min-height: 34px !important;
          padding: 0 !important;
          background: #32221d;
          border-color: #69443c;
          color: #e6a29a;
        }

        .eb-page .eb-subtotal {
          margin-top: 14px;
          color: #e8c98e;
          font-weight: 700;
        }

        .eb-page .eb-total {
          color: #e8c98e;
          font-size: clamp(24px, 4vw, 38px);
          font-weight: 700;
          margin: 12px 0;
          overflow-wrap: anywhere;
        }

        .eb-page .eb-progress {
          height: 8px;
          background: #403829;
          border-radius: 20px;
          overflow: hidden;
          margin: 12px 0;
        }

        .eb-page .eb-progress span {
          display: block;
          height: 100%;
          background: #c8a66b;
          border-radius: 20px;
          transition: width .2s;
        }

        .eb-page .eb-notice {
          color: #dfc38e;
          padding: 12px;
          font-size: 12px;
        }

        .eb-page .eb-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }

        .eb-page .eb-heading h3 {
          margin: 0;
        }

        @media (max-width: 550px) {
          .eb-page .eb-panel {
            padding: 15px;
          }

          .eb-page .eb-result {
            padding: 10px;
          }
        }
      `}</style>

      <div className="eb-panel">
        <small>EQUIPMENT PLANNER</small>

        <h2 className="eb-title">
          장비 장바구니 · 구매 견적
        </h2>

        <p>
          구매하고 싶은 카메라, 렌즈, 필름,
          액세서리를 담아 예상 비용을 계산하세요.
        </p>
      </div>

      <div className="eb-panel">
        <h3>장비 검색</h3>

        <input
          value={query}
          placeholder="장비명 또는 브랜드 검색"
          onChange={e => setQuery(e.target.value)}
        />

        <div className="eb-filters">
          {[
            '전체',
            '카메라',
            '렌즈',
            '필름',
            '액세서리',
          ].map(item => (
            <button
              key={item}
              type="button"
              className={
                category === item ? 'eb-active' : ''
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="eb-results">
          {results.map(product => (
            <div
              className="eb-result"
              key={product.name}
            >
              <div className="eb-info">
                <small>{product.category}</small>

                <strong>{product.name}</strong>

                <small>
                  {product.price === null
                    ? '가격 확인 필요'
                    : money(product.price)}
                </small>

                <div>
                  <a
                    href={product.source ||
                      priceSearch(product.name)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {product.source
                      ? '공식 기준가 출처 ↗'
                      : '가격 검색 ↗'}
                  </a>
                </div>
              </div>

              <button
                type="button"
                className="eb-primary"
                onClick={() => addProduct(product)}
              >
                + 담기
              </button>
            </div>
          ))}
        </div>

        {results.length === 0 && (
          <p>검색 결과가 없습니다.</p>
        )}

        <div className="eb-direct">
          <select
            aria-label="직접 등록 장비 종류"
            value={directCategory}
            onChange={e =>
              setDirectCategory(e.target.value)
            }
          >
            {[
              '카메라',
              '렌즈',
              '필름',
              '액세서리',
              '기타',
            ].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <button
            type="button"
            disabled={!query.trim()}
            onClick={() => addProduct({
              name: query.trim(),
              category: directCategory,
              price: null,
            })}
          >
            직접 등록
          </button>
        </div>

        <p style={{ marginTop: 12 }}>
          일부 캐논 제품은 2026년 공식 공지 가격을
          사용합니다. 카메라는 별도 표시가 없으면
          바디 가격이며, 나머지 장비는 직접 가격을
          입력할 수 있습니다.
        </p>
      </div>

      {notice && (
        <div className="eb-notice" role="status">
          {notice}
        </div>
      )}

      <div className="eb-panel">
        <div className="eb-heading">
          <h3>
            구매 예정 장비 ({quantity}개)
          </h3>

          <button
            type="button"
            disabled={!cart.length}
            onClick={clearCart}
          >
            전체 비우기
          </button>
        </div>

        {cart.length === 0 && (
          <p style={{ padding: '30px 0' }}>
            아직 담은 장비가 없습니다.
          </p>
        )}

        {cart.map(item => (
          <article
            className="eb-cart-item"
            key={item.id}
          >
            <small>{item.category}</small>

            <h4>{item.name}</h4>

            <button
              type="button"
              className="eb-delete"
              title="장비 삭제"
              aria-label={`${item.name} 삭제`}
              onClick={() => removeItem(item.id)}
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

            <div className="eb-cart-controls">
              <div className="eb-price-field">
                <label htmlFor={`eb-price-${item.id}`}>
                  예상 단가 (원)
                </label>

                <input
                  id={`eb-price-${item.id}`}
                  type="number"
                  min="0"
                  step="1"
                  value={item.price ?? ''}
                  placeholder="가격 입력"
                  onChange={e =>
                    changePrice(item.id, e.target.value)
                  }
                />
              </div>

              <div>
                <label>수량</label>

                <div className="eb-quantity">
                  <button
                    type="button"
                    aria-label="수량 감소"
                    disabled={item.quantity <= 1}
                    onClick={() =>
                      changeQuantity(item.id, -1)
                    }
                  >
                    −
                  </button>

                  <strong>{item.quantity}</strong>

                  <button
                    type="button"
                    aria-label="수량 증가"
                    disabled={item.quantity >= 999}
                    onClick={() =>
                      changeQuantity(item.id, 1)
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <a
                href={item.source ||
                  priceSearch(item.name)}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: '#c8a66b',
                  fontSize: 12,
                }}
              >
                가격 확인 ↗
              </a>
            </div>

            <div className="eb-subtotal">
              {item.price === null
                ? '소계: 가격 미입력'
                : `소계: ${money(
                    item.price * item.quantity
                  )}`}
            </div>
          </article>
        ))}
      </div>

      <div className="eb-panel">
        <h3>최종 구매 견적</h3>

        <label htmlFor="eb-budget">
          나의 구매 예산 (원)
        </label>

        <input
          id="eb-budget"
          type="number"
          min="0"
          step="1"
          value={budget}
          onChange={e =>
            changeBudget(e.target.value)
          }
        />

        <p style={{ marginTop: 18 }}>
          {missing > 0
            ? '가격이 입력된 장비의 합계'
            : '총 예상 구매 금액'}
        </p>

        <div className="eb-total">
          {money(total)}
        </div>

        {budgetAmount > 0 && (
          <>
            <div className="eb-progress">
              <span style={{
                width: `${Math.min(
                  100,
                  total / budgetAmount * 100
                )}%`,
                background: remaining < 0
                  ? '#bc7664'
                  : '#c8a66b',
              }} />
            </div>

            <p>
              예산 사용률: {
                (total / budgetAmount * 100)
                  .toFixed(1)
              }%
            </p>

            <p style={{
              marginTop: 12,
              color: remaining < 0
                ? '#e6a29a'
                : '#91be99',
              fontWeight: 700,
            }}>
              {remaining < 0
                ? `예산 초과: ${money(-remaining)}`
                : `남은 예산: ${money(remaining)}`}
            </p>
          </>
        )}

        {missing > 0 && (
          <p style={{
            color: '#e6b18a',
            marginTop: 15,
          }}>
            가격이 입력되지 않은 장비가
            {` ${missing}종 `}있습니다.
            해당 장비는 현재 견적에서 제외됩니다.
          </p>
        )}

        <p style={{ marginTop: 16 }}>
          배송비와 할인은 포함되지 않습니다.
          장바구니와 예산은 현재 브라우저에
          자동 저장되며 실제 결제는 진행되지 않습니다.
        </p>
      </div>
    </section>
  )
}

export default EquipmentBudget
