import type { MenuId } from '../App'

type PlaceholderProps = {
  menu: MenuId
  onMove: (menu: MenuId) => void
}

const content: Partial<Record<MenuId, { label: string; description: string; cards: string[] }>> = {
  shoot: { label: 'LIVE CAMERA', description: '카메라 뷰파인더와 촬영 설정 화면을 준비합니다.', cards: ['카메라 접근', '촬영 설정', '최근 촬영 저장'] },
  practice: { label: 'VIRTUAL STUDIO', description: '실제 장소와 거리 사진에서 촬영을 연습할 수 있습니다.', cards: ['장소 검색', '카메라 조작', '설정 비교'] },
  spots: { label: 'PHOTO SPOTS', description: '지역과 촬영 목적에 맞는 명소를 탐색합니다.', cards: ['지역 필터', '지도 보기', '관심 명소'] },
  weather: { label: 'WEATHER GUIDE', description: '날씨와 촬영 적합도를 지역별로 확인합니다.', cards: ['오늘 날씨', '촬영 순위', '추천 설정'] },
  recent: { label: 'MY LIBRARY', description: '촬영한 사진과 메모를 한곳에서 관리합니다.', cards: ['사진 업로드', 'EXIF 분석', '촬영 메모'] },
  camera: { label: 'CAMERA DATABASE', description: '제조사와 모델별 카메라를 탐색합니다.', cards: ['종류 필터', '제품 비교', '예산 추천'] },
  lens: { label: 'LENS DATABASE', description: '카메라와 호환되는 렌즈를 검색합니다.', cards: ['초점거리', '조리개 범위', '호환성'] },
  'film-camera': { label: 'ANALOG CAMERA', description: '필름카메라 모델과 사용법을 확인합니다.', cards: ['제품 사진', '필름 규격', '장단점'] },
  film: { label: 'FILM STOCK', description: '필름별 색감과 특징을 비교합니다.', cards: ['ISO·감도', '참고 비용', '촬영 예시'] },
  compare: { label: 'SPECIFICATION', description: '카메라 모델의 사양을 나란히 비교합니다.', cards: ['최대 3개 비교', '센서', '무게·가격'] },
  learning: { label: 'PHOTO SCHOOL', description: '기초 원리와 구도 수업을 학습합니다.', cards: ['노출 삼각형', '사진 구도', '빛 활용'] },
  gear: { label: 'MY COLLECTION', description: '보유 카메라, 렌즈와 액세서리를 관리합니다.', cards: ['장비 등록', '구매 기록', '보증기간'] },
  settings: { label: 'PREFERENCES', description: '프로필과 기본 촬영 설정을 관리합니다.', cards: ['개인 설정', '데이터 백업', '개인정보'] },
}

function PlaceholderPage({ menu, onMove }: PlaceholderProps) {
  const page = content[menu] ?? { label: 'PHOTO SHOOT', description: '선택한 메뉴의 화면을 준비합니다.', cards: ['기능 준비 중'] }

  return (
    <section className="content-page">
      <div className="page-intro">
        <span>{page.label}</span>
        <h2>{page.description}</h2>
      </div>
      <div className="placeholder-grid">
        {page.cards.map((card, index) => (
          <article className="placeholder-card" key={card}>
            <div className="placeholder-number">0{index + 1}</div>
            <h3>{card}</h3>
            <p>기획서의 해당 기능을 단계적으로 구현할 준비 화면입니다.</p>
            {menu === 'camera' || menu === 'lens' || menu === 'film-camera' ? (
              <button onClick={() => onMove(menu === 'lens' ? 'lens' : 'camera')}>자세히 보기</button>
            ) : menu === 'shoot' ? (
              <button onClick={() => onMove('practice')}>연습 화면으로 이동</button>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}

export default PlaceholderPage
