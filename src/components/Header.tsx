type HeaderProps = {
  eyebrow: string
  title: string
  onMenu: () => void
}

function Header({ eyebrow, title, onMenu }: HeaderProps) {
  return (
    <header className="top-header">
      <button className="mobile-menu" onClick={onMenu} aria-label="메뉴 열기">≡</button>
      <div className="header-title">
        <p>{eyebrow}</p>
        <h1>{title}</h1>
      </div>
      <div className="header-tools">
        <label className="global-search">
          <span aria-hidden="true">⌕</span>
          <input placeholder="촬영 장소, 카메라, 렌즈 검색" aria-label="전체 검색" />
        </label>
        <button className="icon-button" aria-label="알림">♢</button>
        <button className="header-avatar" aria-label="프로필">김</button>
      </div>
    </header>
  )
}

export default Header
