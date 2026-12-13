
import { useState } from 'react'
import type { MenuId } from '../App'

type Props = {
  onMove?: (menu: MenuId) => void
}

type Lesson = {
  title: string
  english: string
  description: string
  aperture: string
  shutter: string
  iso: string
  lens: string
  tips: string[]
  mistakes: string
  diagram?: string
}

type Category = {
  id: string
  name: string
  english: string
  description: string
  icon: string
  lessons: Lesson[]
}

const categories: Category[] = [
  {
    id: 'composition',
    name: '사진 구도',
    english: 'COMPOSITION',
    description: '사진의 균형과 시선을 결정하는 구도',
    icon: '▦',
    lessons: [
      {
        title: '삼분할 구도',
        english: 'Rule of Thirds',
        description: '화면을 가로와 세로로 각각 3등분하고 주요 피사체를 교차점에 배치하는 구도입니다.',
        aperture: 'F4 ~ F8',
        shutter: '1/125초 이상',
        iso: '100 ~ 400',
        lens: '24 ~ 50mm',
        diagram: 'thirds',
        tips: [
          '카메라의 격자선 표시 기능을 켜세요.',
          '주요 피사체를 격자선 교차점에 배치하세요.',
          '풍경 사진에서는 수평선을 위쪽 또는 아래쪽 선에 맞춰보세요.',
          '피사체가 바라보는 방향에 여백을 남겨보세요.',
        ],
        mistakes: '모든 피사체를 반드시 교차점에 배치할 필요는 없습니다.',
      },
      {
        title: '중앙 구도',
        english: 'Central Composition',
        description: '주요 피사체를 사진 중앙에 배치하여 안정감과 집중력을 높이는 구도입니다.',
        aperture: 'F4 ~ F8',
        shutter: '1/125초 이상',
        iso: '100 ~ 400',
        lens: '35 ~ 50mm',
        diagram: 'center',
        tips: [
          '피사체를 화면 중앙에 배치하세요.',
          '주변 배경을 최대한 단순하게 정리하세요.',
          '좌우 균형과 수평을 확인하세요.',
        ],
        mistakes: '배경이 복잡하면 중앙 피사체의 집중도가 떨어질 수 있습니다.',
      },
      {
        title: '대칭 구도',
        english: 'Symmetry',
        description: '화면의 좌우 또는 상하를 균형 있게 구성하는 촬영 방식입니다.',
        aperture: 'F5.6 ~ F11',
        shutter: '1/125초 이상',
        iso: '100 ~ 400',
        lens: '16 ~ 35mm',
        diagram: 'symmetry',
        tips: [
          '건축물이나 복도의 중앙을 찾아보세요.',
          '카메라의 수평과 수직을 맞추세요.',
          '물에 비친 반영을 활용해 보세요.',
        ],
        mistakes: '카메라가 기울어지면 대칭의 균형이 무너질 수 있습니다.',
      },
      {
        title: '리딩 라인',
        english: 'Leading Lines',
        description: '길이나 건축물의 선을 활용하여 감상자의 시선을 피사체로 유도합니다.',
        aperture: 'F5.6 ~ F11',
        shutter: '1/125초 이상',
        iso: '100 ~ 400',
        lens: '16 ~ 35mm',
        diagram: 'leading',
        tips: [
          '도로, 난간, 복도 등 자연스러운 선을 찾으세요.',
          '선이 주요 피사체를 향하도록 배치하세요.',
          '낮은 시점에서도 구도를 확인해 보세요.',
        ],
        mistakes: '선이 화면 밖으로만 향하면 시선이 분산될 수 있습니다.',
      },
      {
        title: '프레임 속 프레임',
        english: 'Frame within a Frame',
        description: '창문, 문, 나뭇가지 등을 활용하여 사진 속에 또 하나의 프레임을 만드는 구도입니다.',
        aperture: 'F4 ~ F8',
        shutter: '1/125초 이상',
        iso: '100 ~ 800',
        lens: '24 ~ 50mm',
        diagram: 'frame',
        tips: [
          '창문이나 문틀 너머의 풍경을 담아보세요.',
          '프레임과 주요 피사체를 구분하세요.',
          '전경을 활용하여 깊이감을 표현하세요.',
        ],
        mistakes: '프레임이 주요 피사체를 지나치게 가리지 않도록 하세요.',
      },
      {
        title: '여백 구도',
        english: 'Negative Space',
        description: '피사체 주변에 넓은 여백을 두어 단순하고 감성적인 분위기를 표현합니다.',
        aperture: 'F4 ~ F8',
        shutter: '1/125초 이상',
        iso: '100 ~ 400',
        lens: '35 ~ 85mm',
        diagram: 'space',
        tips: [
          '하늘이나 단순한 벽면을 활용하세요.',
          '피사체를 화면 한쪽에 작게 배치하세요.',
          '불필요한 요소를 화면에서 제외하세요.',
        ],
        mistakes: '여백 자체가 복잡하면 피사체가 강조되지 않습니다.',
      },
    ],
  },
  {
    id: 'light',
    name: '빛과 조명 활용',
    english: 'LIGHT & SHADOW',
    description: '빛의 방향과 시간대를 활용하는 방법',
    icon: '☼',
    lessons: [
      {
        title: '골든아워 촬영',
        english: 'Golden Hour',
        description: '일출 직후와 일몰 직전의 따뜻하고 부드러운 자연광을 활용합니다.',
        aperture: 'F2.8 ~ F8',
        shutter: '1/125초 이상',
        iso: '100 ~ 800',
        lens: '24 ~ 85mm',
        tips: [
          '일출과 일몰 시간을 미리 확인하세요.',
          '빛이 피사체 옆에서 들어오는 위치를 찾아보세요.',
          '화이트밸런스를 조절하여 따뜻한 분위기를 표현하세요.',
        ],
        mistakes: '밝은 하늘의 세부 정보가 사라지지 않도록 노출을 확인하세요.',
      },
      {
        title: '역광 촬영',
        english: 'Backlighting',
        description: '피사체 뒤쪽에서 들어오는 빛으로 윤곽과 분위기를 표현합니다.',
        aperture: 'F2 ~ F5.6',
        shutter: '1/250초 이상',
        iso: '100 ~ 400',
        lens: '35 ~ 85mm',
        tips: [
          '광원이 피사체 뒤에 위치하도록 구도를 잡으세요.',
          '피사체 밝기에 맞추어 노출을 조절하세요.',
          '렌즈 후드를 활용해 불필요한 플레어를 줄이세요.',
        ],
        mistakes: '태양을 광학 뷰파인더로 직접 바라보지 마세요.',
      },
      {
        title: '순광과 측광',
        english: 'Front & Side Lighting',
        description: '빛의 방향을 바꾸어 피사체의 색상과 입체감을 표현합니다.',
        aperture: 'F4 ~ F8',
        shutter: '1/125초 이상',
        iso: '100 ~ 400',
        lens: '24 ~ 85mm',
        tips: [
          '순광은 색상과 세부 묘사에 활용하세요.',
          '측광은 그림자와 입체감을 표현할 때 활용하세요.',
          '촬영 위치를 바꾸며 빛의 차이를 비교하세요.',
        ],
        mistakes: '강한 직사광선에서는 그림자가 지나치게 진해질 수 있습니다.',
      },
      {
        title: '흐린 날 촬영',
        english: 'Overcast Photography',
        description: '구름을 통과한 부드러운 빛으로 균일한 분위기를 표현합니다.',
        aperture: 'F2.8 ~ F8',
        shutter: '1/125초 이상',
        iso: '200 ~ 800',
        lens: '35 ~ 85mm',
        tips: [
          '꽃과 인물, 거리 풍경을 촬영해 보세요.',
          '색상이 뚜렷한 피사체를 찾아보세요.',
          '필요하면 화이트밸런스를 조절하세요.',
        ],
        mistakes: '하늘이 단조롭다면 화면에서 하늘의 비중을 줄여보세요.',
      },
    ],
  },
  {
    id: 'landscape',
    name: '풍경 사진',
    english: 'LANDSCAPE',
    description: '자연과 여행지의 풍경을 담는 방법',
    icon: '△',
    lessons: [
      {
        title: '자연 풍경 촬영',
        english: 'Nature Landscape',
        description: '산, 바다, 호수 등 자연의 넓은 풍경을 표현합니다.',
        aperture: 'F8 ~ F11',
        shutter: '1/125초 이상',
        iso: '100 ~ 200',
        lens: '16 ~ 35mm',
        tips: [
          '전경, 중경, 배경을 함께 구성하세요.',
          '수평선을 확인하세요.',
          '빛의 방향에 따라 촬영 위치를 바꿔보세요.',
        ],
        mistakes: '지나치게 작은 조리개는 회절로 선명도를 떨어뜨릴 수 있습니다.',
      },
      {
        title: '건축물 촬영',
        english: 'Architecture',
        description: '건축물의 구조와 선, 대칭을 강조하는 촬영 방법입니다.',
        aperture: 'F5.6 ~ F11',
        shutter: '1/125초 이상',
        iso: '100 ~ 400',
        lens: '16 ~ 35mm',
        tips: [
          '건물의 수직선을 확인하세요.',
          '대칭과 반복되는 패턴을 찾아보세요.',
          '건물 전체뿐 아니라 세부 구조도 촬영하세요.',
        ],
        mistakes: '카메라를 과도하게 위로 기울이면 수직선이 모여 보입니다.',
      },
      {
        title: '여행 스냅 촬영',
        english: 'Travel Snapshot',
        description: '여행지의 일상과 분위기를 자연스럽게 기록합니다.',
        aperture: 'F4 ~ F8',
        shutter: '1/250초 이상',
        iso: '100 ~ 800',
        lens: '24 ~ 70mm',
        tips: [
          '유명 관광지뿐 아니라 일상의 풍경도 담아보세요.',
          '장소를 보여주는 주변 환경을 포함하세요.',
          '전체 장면과 세부 장면을 함께 기록하세요.',
        ],
        mistakes: '다른 사람을 촬영할 때는 사생활과 촬영 동의를 존중하세요.',
      },
    ],
  },
  {
    id: 'portrait',
    name: '인물 사진',
    english: 'PORTRAIT',
    description: '인물과 주변 분위기를 자연스럽게 표현',
    icon: '◎',
    lessons: [
      {
        title: '자연광 인물 사진',
        english: 'Natural Light Portrait',
        description: '부드러운 자연광으로 인물의 표정과 분위기를 담습니다.',
        aperture: 'F1.8 ~ F4',
        shutter: '1/250초 이상',
        iso: '100 ~ 800',
        lens: '50 ~ 85mm',
        tips: [
          '창가나 밝은 그늘을 활용하세요.',
          '눈에 초점을 맞추세요.',
          '인물이 편안한 자세를 선택하도록 하세요.',
          '배경과 피사체 사이에 거리를 확보하세요.',
        ],
        mistakes: '너무 얕은 심도에서는 원하는 부분에 초점이 맞지 않을 수 있습니다.',
      },
      {
        title: '환경 인물 사진',
        english: 'Environmental Portrait',
        description: '인물뿐 아니라 주변 장소와 이야기를 함께 담는 방식입니다.',
        aperture: 'F4 ~ F8',
        shutter: '1/250초 이상',
        iso: '100 ~ 800',
        lens: '28 ~ 50mm',
        tips: [
          '인물과 관련된 장소를 선택하세요.',
          '주변 환경을 적절하게 포함하세요.',
          '자연스러운 행동과 순간을 기록하세요.',
        ],
        mistakes: '배경 요소가 인물보다 지나치게 강조되지 않도록 하세요.',
      },
      {
        title: '실루엣 촬영',
        english: 'Silhouette',
        description: '밝은 배경 앞에 피사체의 윤곽을 어둡게 표현합니다.',
        aperture: 'F5.6 ~ F8',
        shutter: '1/250초 이상',
        iso: '100 ~ 400',
        lens: '35 ~ 85mm',
        tips: [
          '일몰처럼 밝고 단순한 배경을 활용하세요.',
          '배경의 밝기를 기준으로 노출을 설정하세요.',
          '피사체의 윤곽이 구분되도록 배치하세요.',
        ],
        mistakes: '피사체가 다른 어두운 물체와 겹치지 않도록 주의하세요.',
      },
    ],
  },
  {
    id: 'night',
    name: '야경 사진',
    english: 'NIGHT PHOTOGRAPHY',
    description: '도시의 불빛과 어두운 환경의 촬영',
    icon: '☾',
    lessons: [
      {
        title: '도시 야경 촬영',
        english: 'City Nightscape',
        description: '도시의 조명과 건축물의 야간 분위기를 담습니다.',
        aperture: 'F5.6 ~ F11',
        shutter: '1 ~ 10초',
        iso: '100 ~ 400',
        lens: '16 ~ 35mm',
        tips: [
          '안전하고 촬영이 허용된 장소를 선택하세요.',
          '삼각대를 사용하여 카메라를 고정하세요.',
          '셀프타이머를 활용해 흔들림을 줄이세요.',
          '밝은 간판과 조명의 노출을 확인하세요.',
        ],
        mistakes: '삼각대 없이 긴 셔터 시간을 사용하면 흔들릴 수 있습니다.',
      },
      {
        title: '빛 궤적 촬영',
        english: 'Light Trails',
        description: '움직이는 불빛을 긴 선의 형태로 표현하는 장노출 촬영입니다.',
        aperture: 'F8 ~ F11',
        shutter: '5 ~ 20초',
        iso: '100 ~ 200',
        lens: '16 ~ 35mm',
        tips: [
          '차도와 분리된 안전한 촬영 장소를 이용하세요.',
          '삼각대로 카메라를 고정하세요.',
          '셔터 시간을 변경하며 빛의 길이를 비교하세요.',
        ],
        mistakes: '차도에 들어가거나 통행을 방해하는 위치에서 촬영하지 마세요.',
      },
      {
        title: '블루아워 촬영',
        english: 'Blue Hour',
        description: '일출 전이나 일몰 후의 푸른 하늘과 도시 조명을 함께 담습니다.',
        aperture: 'F5.6 ~ F8',
        shutter: '1/2 ~ 5초',
        iso: '100 ~ 400',
        lens: '16 ~ 50mm',
        tips: [
          '일몰 전에 안전한 촬영 장소에 도착하세요.',
          '하늘과 도시 조명의 밝기 균형을 확인하세요.',
          '시간에 따라 변하는 색감을 기록하세요.',
        ],
        mistakes: '하늘이 완전히 어두워지면 블루아워의 색감을 얻기 어렵습니다.',
      },
    ],
  },
  {
    id: 'street',
    name: '거리와 일상 사진',
    english: 'STREET & DAILY',
    description: '일상 속 특별한 순간을 기록하는 방법',
    icon: '▤',
    lessons: [
      {
        title: '거리 스냅',
        english: 'Street Photography',
        description: '거리의 풍경과 일상적인 순간을 기록하는 사진입니다.',
        aperture: 'F4 ~ F8',
        shutter: '1/250초 이상',
        iso: '100 ~ 1600',
        lens: '28 ~ 50mm',
        tips: [
          '빛과 그림자가 만드는 형태를 찾아보세요.',
          '간판과 건축물의 색상을 활용하세요.',
          '주변 사람의 사생활을 존중하세요.',
        ],
        mistakes: '타인의 동의 없이 민감하거나 사적인 상황을 촬영하지 마세요.',
      },
      {
        title: '카페 감성 사진',
        english: 'Cafe Photography',
        description: '음식, 소품, 공간의 분위기를 자연스럽게 표현합니다.',
        aperture: 'F2 ~ F4',
        shutter: '1/125초 이상',
        iso: '200 ~ 1600',
        lens: '35 ~ 50mm',
        tips: [
          '창가의 부드러운 빛을 활용하세요.',
          '컵과 소품의 배치를 정리하세요.',
          '정면, 측면, 위쪽 구도를 비교하세요.',
        ],
        mistakes: '서로 다른 색의 조명이 섞이면 색감이 불균형해질 수 있습니다.',
      },
    ],
  },
  {
    id: 'film',
    name: '필름 감성 사진',
    english: 'ANALOG MOOD',
    description: '필름 특유의 색감과 분위기를 표현',
    icon: '▥',
    lessons: [
      {
        title: '따뜻한 빈티지 색감',
        english: 'Warm Vintage',
        description: '따뜻한 색조와 부드러운 대비를 활용하여 아날로그 분위기를 표현합니다.',
        aperture: 'F2.8 ~ F5.6',
        shutter: '1/125초 이상',
        iso: '200 ~ 400',
        lens: '35 ~ 50mm',
        tips: [
          '오후의 따뜻한 자연광을 활용하세요.',
          '갈색, 베이지색, 녹색 계열의 장면을 찾아보세요.',
          'Kodak Gold 200 같은 필름의 특성을 참고하세요.',
        ],
        mistakes: '과도한 노란색 보정은 자연스러운 색감을 해칠 수 있습니다.',
      },
      {
        title: '흑백 사진',
        english: 'Black and White',
        description: '색상 대신 빛과 그림자, 형태와 질감을 강조합니다.',
        aperture: 'F4 ~ F8',
        shutter: '1/125초 이상',
        iso: '100 ~ 400',
        lens: '35 ~ 50mm',
        tips: [
          '명암 차이가 있는 장면을 찾아보세요.',
          '반복되는 형태와 질감을 활용하세요.',
          'Ilford HP5 Plus 400 등의 흑백 필름을 참고하세요.',
        ],
        mistakes: '색상을 제거하는 것만으로 좋은 흑백 사진이 되는 것은 아닙니다.',
      },
      {
        title: '부드러운 파스텔 색감',
        english: 'Soft Pastel',
        description: '낮은 대비와 은은한 색상을 활용하는 촬영 스타일입니다.',
        aperture: 'F2.8 ~ F5.6',
        shutter: '1/125초 이상',
        iso: '100 ~ 400',
        lens: '35 ~ 85mm',
        tips: [
          '밝은 그늘이나 흐린 날의 빛을 활용하세요.',
          '채도가 낮은 색상의 피사체를 선택하세요.',
          '하이라이트가 사라지지 않도록 노출을 확인하세요.',
        ],
        mistakes: '과도한 노출이나 보정으로 세부 정보가 사라지지 않도록 하세요.',
      },
    ],
  },
]

function CompositionDiagram({
  kind,
}: {
  kind: string
}) {
  return (
    <svg
      viewBox="0 0 600 340"
      width="100%"
      role="img"
      aria-label="사진 구도 설명 그림"
      style={{
        display: 'block',
        borderRadius: 10,
        background: '#25271f',
      }}
    >
      <rect
        width="600"
        height="340"
        fill="#777e72"
      />

      <circle
        cx="475"
        cy="75"
        r="32"
        fill="#e3c38a"
      />

      <path
        d="M0 245 L140 105 L290 245 L410 135 L600 245 Z"
        fill="#434e45"
      />

      <path
        d="M0 260 Q150 215 300 265 T600 250 V340 H0 Z"
        fill="#29392e"
      />

      {kind === 'thirds' && (
        <>
          <g
            stroke="#f6e4b6"
            strokeWidth="2"
            strokeDasharray="7 5"
          >
            <path d="M200 0 V340 M400 0 V340" />
            <path d="M0 113 H600 M0 227 H600" />
          </g>

          <g fill="#f3ca79">
            <circle cx="200" cy="113" r="7" />
            <circle cx="400" cy="113" r="7" />
            <circle cx="200" cy="227" r="7" />
            <circle cx="400" cy="227" r="7" />
          </g>

          <rect
            x="392"
            y="180"
            width="16"
            height="48"
            fill="#392d20"
          />

          <circle
            cx="400"
            cy="155"
            r="37"
            fill="#c4aa6a"
          />
        </>
      )}

      {kind === 'center' && (
        <>
          <circle
            cx="300"
            cy="170"
            r="65"
            fill="#c4aa6a"
          />

          <path
            d="M300 0 V340 M0 170 H600"
            stroke="#f4e3b9"
            strokeWidth="2"
            strokeDasharray="8 5"
          />

          <circle
            cx="300"
            cy="170"
            r="8"
            fill="#fff0c9"
          />
        </>
      )}

      {kind === 'symmetry' && (
        <>
          <rect
            width="600"
            height="340"
            fill="#393a33"
          />

          {[0, 1, 2, 3].map((n) => (
            <g key={n}>
              <rect
                x={35 + n * 62}
                y={30 + n * 15}
                width="32"
                height={280 - n * 30}
                fill="#a29578"
              />

              <rect
                x={533 - n * 62}
                y={30 + n * 15}
                width="32"
                height={280 - n * 30}
                fill="#a29578"
              />
            </g>
          ))}

          <path
            d="M300 0 V340"
            stroke="#f4d38f"
            strokeWidth="2"
            strokeDasharray="8 5"
          />
        </>
      )}

      {kind === 'leading' && (
        <>
          <path
            d="M50 340 L300 140 L550 340 Z"
            fill="#a39a82"
          />

          <path
            d="M50 340 L300 140 L550 340"
            stroke="#f2ce82"
            strokeWidth="4"
            fill="none"
          />

          <circle
            cx="300"
            cy="140"
            r="12"
            fill="#f5d99b"
          />
        </>
      )}

      {kind === 'frame' && (
        <>
          <rect
            x="35"
            y="25"
            width="530"
            height="290"
            stroke="#32281c"
            strokeWidth="48"
            fill="none"
          />

          <rect
            x="60"
            y="50"
            width="480"
            height="240"
            stroke="#e6c17d"
            strokeWidth="2"
            fill="none"
          />
        </>
      )}

      {kind === 'space' && (
        <>
          <rect
            width="600"
            height="340"
            fill="#8e9994"
          />

          <rect
            y="280"
            width="600"
            height="60"
            fill="#3a4a3d"
          />

          <rect
            x="430"
            y="235"
            width="12"
            height="45"
            fill="#443426"
          />

          <circle
            cx="436"
            cy="215"
            r="36"
            fill="#4b5e40"
          />
        </>
      )}
    </svg>
  )
}

const storageKey = 'photoshoot-guide-completed'

function GearPage(_props: Props) {
  const [category, setCategory] =
    useState<Category | null>(null)

  const [lesson, setLesson] =
    useState<Lesson | null>(null)

  const [query, setQuery] = useState('')

  const [completed, setCompleted] =
    useState<string[]>(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem(storageKey) || '[]'
        )

        return Array.isArray(saved)
          ? saved.filter(
              (item) => typeof item === 'string'
            )
          : []
      } catch {
        return []
      }
    })

  const allLessons = categories.flatMap(
    (item) =>
      item.lessons.map((entry) => ({
        category: item,
        lesson: entry,
      }))
  )

  const total = allLessons.length

  const progress = Math.round(
    (allLessons.filter((item) =>
      completed.includes(item.lesson.title)
    ).length / total) * 100
  )

  const results = allLessons.filter((item) =>
    [
      item.lesson.title,
      item.lesson.english,
      item.lesson.description,
      item.category.name,
      ...item.lesson.tips,
    ]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  )

  function openLesson(
    nextCategory: Category,
    nextLesson: Lesson
  ) {
    setCategory(nextCategory)
    setLesson(nextLesson)
    setQuery('')
  }

  function toggleCompleted(title: string) {
    const next = completed.includes(title)
      ? completed.filter((item) => item !== title)
      : [...completed, title]

    setCompleted(next)

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(next)
      )
    } catch {
      // 저장소 사용이 제한된 경우
    }
  }

  function goHome() {
    setCategory(null)
    setLesson(null)
    setQuery('')
  }

  return (
    <div className="ps-guide">
      <style>{`
        .ps-guide {
          --gold: #c9a76b;
          --ivory: #f1e8d7;
          --muted: #a89c88;
          color: var(--ivory);
          width: 100%;
          padding-bottom: 50px;
        }

        .ps-guide * {
          box-sizing: border-box;
        }

        .ps-guide-hero {
          padding: 36px;
          border: 1px solid #443b2d;
          border-radius: 12px;
          background: linear-gradient(
            120deg, #2d2519, #191710
          );
          margin-bottom: 24px;
        }

        .ps-guide-label {
          font-size: 11px;
          letter-spacing: 3px;
          color: var(--gold);
        }

        .ps-guide h1 {
          font-size: clamp(26px, 3vw, 38px);
          font-weight: 500;
          margin: 16px 0;
          color: var(--ivory);
        }

        .ps-guide h2,
        .ps-guide h3 {
          color: var(--ivory);
        }

        .ps-guide p {
          color: var(--muted);
          line-height: 1.9;
        }

        .ps-guide-progress {
          max-width: 440px;
          margin-top: 25px;
        }

        .ps-guide-progress-info {
          display: flex;
          justify-content: space-between;
          color: var(--gold);
          font-size: 12px;
          margin-bottom: 10px;
        }

        .ps-guide-track {
          height: 7px;
          background: #3c3427;
          border-radius: 20px;
          overflow: hidden;
        }

        .ps-guide-fill {
          height: 100%;
          background: #c9a76b;
          border-radius: 20px;
          transition: width .3s;
        }

        .ps-guide-search {
          width: 100%;
          padding: 17px 20px;
          border-radius: 9px;
          border: 1px solid #51452f;
          background: #1d1913;
          color: var(--ivory);
          font-size: 15px;
          outline: none;
          margin-bottom: 24px;
        }

        .ps-guide-search:focus {
          border-color: var(--gold);
        }

        .ps-guide-grid {
          display: grid;
          grid-template-columns:
            repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .ps-guide-card {
          min-width: 0;
          padding: 24px;
          border: 1px solid #41392b;
          background: #1c1913;
          border-radius: 11px;
          color: var(--ivory);
          text-align: left;
          cursor: pointer;
          transition: .2s;
        }

        .ps-guide-card:hover {
          border-color: var(--gold);
          background: #2b2419;
          transform: translateY(-2px);
        }

        .ps-guide-icon {
          font-size: 44px;
          color: var(--gold);
          display: block;
          margin-bottom: 25px;
        }

        .ps-guide-card h3 {
          font-size: 23px;
          margin: 12px 0;
        }

        .ps-guide-card p {
          font-size: 13px;
          margin: 10px 0 22px;
        }

        .ps-guide-count {
          color: var(--gold);
          font-size: 12px;
        }

        .ps-guide-nav {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 24px;
        }

        .ps-guide-button {
          padding: 12px 18px;
          background: #292218;
          color: var(--gold);
          border: 1px solid #655237;
          border-radius: 8px;
          cursor: pointer;
          font-size: 13px;
        }

        .ps-guide-button:hover {
          background: #42331f;
        }

        .ps-guide-primary {
          background: #c9a76b;
          color: #20190f;
          border-color: #c9a76b;
          font-weight: 700;
        }

        .ps-guide-primary:hover {
          background: #e1c28b;
        }

        .ps-guide-detail {
          padding: 30px;
          background: #1d1913;
          border: 1px solid #51442f;
          border-radius: 12px;
        }

        .ps-guide-detail h2 {
          font-size: 32px;
          margin: 15px 0;
        }

        .ps-guide-diagram {
          max-width: 760px;
          margin: 25px auto;
        }

        .ps-guide-section {
          border-top: 1px solid #40382a;
          padding-top: 24px;
          margin-top: 24px;
        }

        .ps-guide-section h3 {
          color: var(--gold);
          font-size: 18px;
          margin: 0 0 20px;
        }

        .ps-guide-settings {
          display: grid;
          grid-template-columns:
            repeat(4, minmax(0, 1fr));
          gap: 12px;
        }

        .ps-guide-setting {
          padding: 20px 12px;
          background: #2a241a;
          border: 1px solid #51432d;
          border-radius: 8px;
          text-align: center;
        }

        .ps-guide-setting span {
          display: block;
          font-size: 12px;
          color: var(--muted);
          margin-bottom: 12px;
        }

        .ps-guide-setting strong {
          color: var(--gold);
          font-size: 18px;
        }

        .ps-guide-tip {
          display: flex;
          gap: 15px;
          align-items: flex-start;
          margin-bottom: 12px;
          padding: 17px;
          background: #252017;
          border-radius: 8px;
          color: #e3d8c5;
          line-height: 1.8;
        }

        .ps-guide-number {
          color: var(--gold);
          font-size: 13px;
          min-width: 25px;
          padding-top: 3px;
        }

        .ps-guide-warning {
          border-left: 3px solid #c9a76b;
          background: #30261a;
          padding: 18px;
          border-radius: 5px;
          color: #dfcba8;
          line-height: 1.8;
        }

        .ps-guide-empty {
          padding: 50px 20px;
          text-align: center;
          color: var(--muted);
          border: 1px dashed #51442f;
          border-radius: 10px;
        }

        .ps-guide-done {
          color: #b9c99d;
          font-size: 12px;
        }

        @media (max-width: 1050px) {
          .ps-guide-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));
          }

          .ps-guide-settings {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .ps-guide-grid {
            grid-template-columns: 1fr;
          }

          .ps-guide-hero,
          .ps-guide-detail {
            padding: 20px;
          }

          .ps-guide-card {
            padding: 20px;
          }
        }
      `}</style>

      <section className="ps-guide-hero">
        <div className="ps-guide-label">
          PHOTOGRAPHY GUIDE
        </div>

        <h1>같은 풍경, 다른 시선.</h1>

        <p>
          사진 구도부터 빛의 활용, 상황별 촬영 설정까지.
          <br />
          나만의 사진을 완성하는 실전 촬영 방법을
          알아보세요.
        </p>

        <div className="ps-guide-progress">
          <div className="ps-guide-progress-info">
            <span>나의 학습 진행률</span>
            <span>{progress}%</span>
          </div>

          <div className="ps-guide-track">
            <div
              className="ps-guide-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      <input
        className="ps-guide-search"
        placeholder="⌕ 삼분할, 야경, 인물 등 촬영 방법 검색"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setCategory(null)
          setLesson(null)
        }}
      />

      {(category || lesson) && (
        <div className="ps-guide-nav">
          <button
            type="button"
            className="ps-guide-button"
            onClick={goHome}
          >
            ← 전체 카테고리
          </button>

          {lesson && category && (
            <button
              type="button"
              className="ps-guide-button"
              onClick={() => setLesson(null)}
            >
              ← {category.name}
            </button>
          )}
        </div>
      )}

      {!category && !lesson && !query.trim() && (
        <div className="ps-guide-grid">
          {categories.map((item) => (
            <button
              type="button"
              className="ps-guide-card"
              key={item.id}
              onClick={() => setCategory(item)}
            >
              <span className="ps-guide-icon">
                {item.icon}
              </span>

              <div className="ps-guide-label">
                {item.english}
              </div>

              <h3>{item.name}</h3>

              <p>{item.description}</p>

              <span className="ps-guide-count">
                {item.lessons.length}개 촬영 가이드
                {' · '}
                {
                  item.lessons.filter((entry) =>
                    completed.includes(entry.title)
                  ).length
                }
                개 완료 →
              </span>
            </button>
          ))}
        </div>
      )}

      {!category && !lesson && query.trim() && (
        <>
          <p>검색 결과 {results.length}개</p>

          {results.length === 0 ? (
            <div className="ps-guide-empty">
              검색 결과가 없습니다.
            </div>
          ) : (
            <div className="ps-guide-grid">
              {results.map((item) => (
                <button
                  type="button"
                  className="ps-guide-card"
                  key={item.lesson.title}
                  onClick={() =>
                    openLesson(
                      item.category,
                      item.lesson
                    )
                  }
                >
                  <div className="ps-guide-label">
                    {item.category.name}
                  </div>

                  <h3>{item.lesson.title}</h3>

                  <p>{item.lesson.description}</p>

                  <span className="ps-guide-count">
                    자세히 보기 →
                  </span>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {category && !lesson && (
        <>
          <div className="ps-guide-label">
            {category.english}
          </div>

          <h2>{category.name}</h2>

          <p>{category.description}</p>

          <div className="ps-guide-grid">
            {category.lessons.map((item) => (
              <button
                type="button"
                className="ps-guide-card"
                key={item.title}
                onClick={() =>
                  openLesson(category, item)
                }
              >
                {item.diagram && (
                  <CompositionDiagram
                    kind={item.diagram}
                  />
                )}

                <div
                  className="ps-guide-label"
                  style={{ marginTop: 18 }}
                >
                  {item.english}
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                {completed.includes(item.title) ? (
                  <span className="ps-guide-done">
                    ✓ 학습 완료
                  </span>
                ) : (
                  <span className="ps-guide-count">
                    촬영 방법 알아보기 →
                  </span>
                )}
              </button>
            ))}
          </div>
        </>
      )}

      {lesson && (
        <article className="ps-guide-detail">
          <div className="ps-guide-label">
            {lesson.english}
          </div>

          <h2>{lesson.title}</h2>

          <p>{lesson.description}</p>

          {lesson.diagram && (
            <div className="ps-guide-diagram">
              <CompositionDiagram
                kind={lesson.diagram}
              />

              <p
                style={{
                  textAlign: 'center',
                  fontSize: 12,
                }}
              >
                피사체 배치와 구도를 보여주는 예시
              </p>
            </div>
          )}

          <section className="ps-guide-section">
            <h3>01. 추천 카메라 설정</h3>

            <div className="ps-guide-settings">
              {[
                {
                  name: '조리개',
                  value: lesson.aperture,
                },
                {
                  name: '셔터스피드',
                  value: lesson.shutter,
                },
                {
                  name: 'ISO',
                  value: lesson.iso,
                },
                {
                  name: '추천 초점거리',
                  value: lesson.lens,
                },
              ].map((item) => (
                <div
                  className="ps-guide-setting"
                  key={item.name}
                >
                  <span>{item.name}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>

            <p style={{ fontSize: 12 }}>
              설정값은 일반적인 촬영 시작점입니다.
              실제 밝기와 피사체 움직임에 따라
              조절하세요.
              초점거리는 풀프레임 환산 기준입니다.
            </p>
          </section>

          <section className="ps-guide-section">
            <h3>02. 실전 촬영 방법</h3>

            {lesson.tips.map((tip, index) => (
              <div
                className="ps-guide-tip"
                key={tip}
              >
                <span className="ps-guide-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span>{tip}</span>
              </div>
            ))}
          </section>

          <section className="ps-guide-section">
            <h3>03. 촬영 시 주의할 점</h3>

            <div className="ps-guide-warning">
              {lesson.mistakes}
            </div>
          </section>

          <section className="ps-guide-section">
            <button
              type="button"
              className="ps-guide-button ps-guide-primary"
              onClick={() =>
                toggleCompleted(lesson.title)
              }
            >
              {completed.includes(lesson.title)
                ? '✓ 학습 완료 · 완료 취소'
                : '✓ 학습 완료하기'}
            </button>
          </section>
        </article>
      )}
    </div>
  )
}

export default GearPage

