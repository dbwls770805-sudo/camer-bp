
import { useState } from 'react'
import type { MenuId } from '../App'

type SidebarProps = {
  active: MenuId
  onMove: (menu: MenuId) => void
  open: boolean
}

type Item = {
  id: MenuId
  icon: string
  label: string
}

const shooting: Item[] = [
  { id: 'dashboard', icon: '◎', label: '대시보드' },
  { id: 'shoot', icon: '◉', label: '촬영 시작' },
  { id: 'practice', icon: '◇', label: '가상 촬영 연습' },
  { id: 'spots', icon: '⌖', label: '근처 촬영 명소' },
  { id: 'weather', icon: '☀', label: '날씨 촬영 추천' },
  { id: 'recent', icon: '▧', label: '최근 촬영' },
]

const mine: Item[] = [
  {
    id: 'my-equipment',
    icon: '▦',
    label: '내 보유 카메라',
  },
  {
    id: 'compatible-lenses',
    icon: '◯',
    label: '호환 렌즈',
  },
  {
    id: 'recommended-lenses',
    icon: '◇',
    label: '기종별 맞춤 렌즈 추천',
  },
]

const library: Item[] = [
  { id: 'camera', icon: '▣', label: '전체 카메라' },
  { id: 'lens', icon: '◯', label: '전체 렌즈' },
  { id: 'film-camera', icon: '▤', label: '필름카메라' },
  { id: 'film', icon: '▥', label: '필름 소개' },
]

function Sidebar({
  active,
  onMove,
  open,
}: SidebarProps) {
  const [myOpen, setMyOpen] = useState(true)
  const [otherOpen, setOtherOpen] = useState(false)

  function item(i: Item, sub = false) {
    return (
      <button
        key={i.id}
        type="button"
        className={
          active === i.id
            ? 'nav-item active'
            : 'nav-item'
        }
        style={
          sub
            ? {
                paddingLeft: 22,
                height: 36,
                whiteSpace: 'normal',
                lineHeight: 1.2,
              }
            : undefined
        }
        onClick={() => onMove(i.id)}
      >
        <span
          className="nav-icon"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          {i.icon}
        </span>

        <span>{i.label}</span>
      </button>
    )
  }

  return (
    <aside
      className={open ? 'sidebar open' : 'sidebar'}
    >
      <button
        className="brand"
        onClick={() => onMove('dashboard')}
        aria-label="Photo Shoot 대시보드로 이동"
      >
        <span className="brand-mark">
          <span />
        </span>

        <span className="brand-copy">
          <strong>Photo Shoot</strong>
          <small>
            카메라 선택부터 나만의 사진 완성까지.
          </small>
        </span>
      </button>

      <nav
        className="side-nav"
        aria-label="전체 메뉴"
      >
        <div className="nav-group">
          <p>촬영</p>

          {shooting.map((i) => item(i))}
        </div>

        <div className="nav-group">
          <p>장비</p>

          {item({
  id: 'camera',
  icon: '▣',
  label: '카메라 찾기',
})}
          <button
            className="nav-item"
            type="button"
            aria-expanded={myOpen}
            onClick={() =>
              setMyOpen((v) => !v)
            }
          >
            <span
              className="nav-icon"
              aria-hidden="true"
            >
              ▦
            </span>

            <span style={{ flex: 1 }}>
              내 장비
            </span>

            <span aria-hidden="true">
              {myOpen ? '⌄' : '›'}
            </span>
          </button>

          {myOpen &&
            mine.map((i) => item(i, true))}

          <button
            className="nav-item"
            type="button"
            aria-expanded={otherOpen}
            onClick={() =>
              setOtherOpen((v) => !v)
            }
          >
            <span
              className="nav-icon"
              aria-hidden="true"
            >
              ▤
            </span>

            <span style={{ flex: 1 }}>
              그 외 장비
            </span>

            <span aria-hidden="true">
              {otherOpen ? '⌄' : '›'}
            </span>
          </button>

          {otherOpen &&
            library.map((i) => item(i, true))}

          {item({
            id: 'compare',
            icon: '≡',
            label: '카메라 비교',
          })}
        </div>

        <div className="nav-group">
          <p>기록 및 학습</p>

          {item({
            id: 'learning',
            icon: '□',
            label: '사진 촬영 학습',
          })}

          {item({
            id: 'gear',
            icon: '✧',
            label: '촬영팁',
          })}
        </div>

       
      </nav>

      <div className="profile-card">
        <div className="profile-avatar">김</div>

        <div>
          <strong>김사진</strong>
          <small>FREE PLAN</small>
        </div>

        <button aria-label="프로필 메뉴">
          •••
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
