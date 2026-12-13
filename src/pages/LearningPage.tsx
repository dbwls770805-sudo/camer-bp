
import { useState } from 'react'
import type { MenuId } from '../App'

type Props = {
  onMove?: (menu: MenuId) => void
}

type Term = {
  name: string
  english: string
  category: string
  meaning: string
  example: string
  related: string[]
}

const categories = [
  { name: '카메라 기초', icon: '▣', desc: '카메라의 종류와 기본 구조' },
  { name: '노출과 촬영 설정', icon: '☼', desc: '사진의 밝기를 결정하는 요소' },
  { name: '렌즈와 광학', icon: '◎', desc: '렌즈의 구조와 표현 방식' },
  { name: '초점과 촬영 모드', icon: '⊕', desc: '초점 설정과 카메라 조작' },
  { name: '색감과 이미지', icon: '◈', desc: '사진의 색상과 이미지 품질' },
  { name: '사진 구도와 조명', icon: '▧', desc: '사진 구성과 빛의 활용' },
  { name: '필름 사진', icon: '▤', desc: '아날로그 사진의 기본 원리' },
  { name: '카메라 장비', icon: '◇', desc: '촬영에 사용하는 보조 장비' },
]

const terms: Term[] = [
  {
    name: 'DSLR',
    english: 'Digital Single-Lens Reflex',
    category: '카메라 기초',
    meaning: '렌즈로 들어온 빛을 거울과 광학 뷰파인더를 통해 확인하는 디지털 일안 반사식 카메라입니다.',
    example: 'Canon EOS 80D, Nikon D750 등이 대표적입니다.',
    related: ['미러리스', '뷰파인더'],
  },
  {
    name: '미러리스',
    english: 'Mirrorless Camera',
    category: '카메라 기초',
    meaning: 'DSLR의 반사 거울 구조를 제거하고 이미지 센서로 촬영 화면을 확인하는 카메라입니다.',
    example: 'Sony A7 IV, Canon EOS R50 등이 있습니다.',
    related: ['DSLR', '이미지 센서'],
  },
  {
    name: '풀프레임',
    english: 'Full Frame',
    category: '카메라 기초',
    meaning: '약 36×24mm 크기의 이미지 센서를 사용하는 규격입니다.',
    example: '같은 화각과 조리개값에서 APS-C보다 얕은 심도를 표현하기 쉽습니다.',
    related: ['APS-C', '이미지 센서', '심도'],
  },
  {
    name: 'APS-C',
    english: 'Advanced Photo System Type-C',
    category: '카메라 기초',
    meaning: '풀프레임보다 작은 이미지 센서 규격입니다. 제조사에 따라 크기가 조금씩 다릅니다.',
    example: '1.5배 크롭 센서에 35mm 렌즈를 사용하면 약 52.5mm 환산 화각을 얻습니다.',
    related: ['풀프레임', '크롭 팩터'],
  },
  {
    name: '마이크로포서드',
    english: 'Micro Four Thirds',
    category: '카메라 기초',
    meaning: '약 17.3×13mm 크기의 센서를 사용하는 카메라 시스템입니다.',
    example: '25mm 렌즈는 풀프레임 기준 약 50mm 화각에 해당합니다.',
    related: ['이미지 센서', '크롭 팩터'],
  },
  {
    name: '이미지 센서',
    english: 'Image Sensor',
    category: '카메라 기초',
    meaning: '렌즈를 통과한 빛을 전기 신호로 변환하여 디지털 이미지를 만드는 부품입니다.',
    example: 'CMOS 센서가 현대 디지털카메라에 널리 사용됩니다.',
    related: ['풀프레임', 'APS-C', '화소'],
  },
  {
    name: '화소',
    english: 'Pixel / Megapixel',
    category: '카메라 기초',
    meaning: '디지털 이미지를 구성하는 작은 점입니다. 1MP는 약 100만 화소를 의미합니다.',
    example: '24MP 카메라는 약 2400만 화소의 이미지를 기록합니다.',
    related: ['이미지 센서', '해상도'],
  },
  {
    name: '해상도',
    english: 'Resolution',
    category: '카메라 기초',
    meaning: '이미지가 얼마나 많은 세부 정보를 표현할 수 있는지를 나타냅니다.',
    example: '6000×4000픽셀 이미지는 약 2400만 화소입니다.',
    related: ['화소'],
  },
  {
    name: '뷰파인더',
    english: 'Viewfinder',
    category: '카메라 기초',
    meaning: '촬영할 장면과 구도를 확인하는 장치입니다. 광학식 OVF와 전자식 EVF가 있습니다.',
    example: '전자식 뷰파인더에서는 설정에 따른 밝기 변화를 미리 확인할 수 있습니다.',
    related: ['DSLR', '미러리스'],
  },
  {
    name: '크롭 팩터',
    english: 'Crop Factor',
    category: '카메라 기초',
    meaning: '풀프레임 센서와 비교한 센서 크기의 비율로 환산 화각을 계산할 때 사용합니다.',
    example: '50mm 렌즈에 1.5배 크롭 팩터를 적용하면 75mm 상당의 화각입니다.',
    related: ['APS-C', '초점거리', '화각'],
  },
  {
    name: '조리개',
    english: 'Aperture',
    category: '노출과 촬영 설정',
    meaning: '렌즈를 통과하는 빛의 양을 조절하는 장치입니다. F값이 작을수록 조리개가 크게 열립니다.',
    example: 'F1.8은 배경 흐림을 표현하기 좋고 F8은 풍경 촬영에서 넓은 심도를 확보하기 좋습니다.',
    related: ['심도', '셔터스피드', 'ISO'],
  },
  {
    name: '셔터스피드',
    english: 'Shutter Speed',
    category: '노출과 촬영 설정',
    meaning: '이미지 센서 또는 필름에 빛이 기록되는 시간을 의미합니다.',
    example: '1/1000초는 움직임을 멈춰 표현하기 좋고 1초는 빛의 움직임을 표현할 수 있습니다.',
    related: ['조리개', 'ISO', '장노출'],
  },
  {
    name: 'ISO',
    english: 'ISO Sensitivity',
    category: '노출과 촬영 설정',
    meaning: '필름에서는 빛에 대한 감도를 뜻하며 디지털카메라에서는 이미지 밝기와 관련된 감도 설정입니다.',
    example: '어두운 실내에서 ISO를 높이면 더 빠른 셔터스피드를 사용할 수 있지만 노이즈가 증가할 수 있습니다.',
    related: ['노이즈', '셔터스피드', '조리개'],
  },
  {
    name: '노출',
    english: 'Exposure',
    category: '노출과 촬영 설정',
    meaning: '센서나 필름에 기록되는 빛의 양을 의미합니다.',
    example: '조리개를 열거나 셔터 시간을 늘리면 기록되는 빛의 양이 증가합니다.',
    related: ['조리개', '셔터스피드', '노출 삼각형'],
  },
  {
    name: '노출 삼각형',
    english: 'Exposure Triangle',
    category: '노출과 촬영 설정',
    meaning: '조리개, 셔터스피드, ISO의 관계를 설명하는 사진 촬영의 기본 개념입니다.',
    example: '셔터스피드를 빠르게 설정할 때 조리개를 열거나 ISO를 높여 이미지 밝기를 보완할 수 있습니다.',
    related: ['조리개', '셔터스피드', 'ISO'],
  },
  {
    name: '노출 보정',
    english: 'Exposure Compensation',
    category: '노출과 촬영 설정',
    meaning: '자동 노출 기준보다 사진을 밝거나 어둡게 기록하도록 조절하는 기능입니다.',
    example: '눈이 많은 풍경에서는 양의 노출 보정이 도움이 될 수 있습니다.',
    related: ['EV', '측광'],
  },
  {
    name: 'EV',
    english: 'Exposure Value',
    category: '노출과 촬영 설정',
    meaning: '조리개와 셔터 시간의 조합을 나타내는 노출값입니다. 노출 보정에서는 밝기 변화 단위로도 표시됩니다.',
    example: '+1EV 노출 보정은 자동 노출보다 한 스톱 밝게 기록하도록 설정하는 것입니다.',
    related: ['노출 보정', '스톱'],
  },
  {
    name: '스톱',
    english: 'Stop',
    category: '노출과 촬영 설정',
    meaning: '빛의 양 또는 노출 관련 설정이 두 배나 절반으로 변하는 단위입니다.',
    example: '셔터 시간을 1/250초에서 1/125초로 늘리면 빛의 양이 한 스톱 증가합니다.',
    related: ['EV', '노출'],
  },
  {
    name: '장노출',
    english: 'Long Exposure',
    category: '노출과 촬영 설정',
    meaning: '셔터를 비교적 오랜 시간 열어 빛과 움직임을 기록하는 촬영 방식입니다.',
    example: '폭포의 물 흐름을 부드럽게 표현하는 데 사용할 수 있습니다.',
    related: ['셔터스피드', 'ND 필터', '삼각대'],
  },
  {
    name: '히스토그램',
    english: 'Histogram',
    category: '노출과 촬영 설정',
    meaning: '사진의 밝기 분포를 그래프로 보여주는 기능입니다.',
    example: '왼쪽은 어두운 영역, 오른쪽은 밝은 영역의 분포를 나타냅니다.',
    related: ['노출', '하이라이트', '섀도우'],
  },
  {
    name: '초점거리',
    english: 'Focal Length',
    category: '렌즈와 광학',
    meaning: '렌즈의 광학적 특성을 나타내는 거리로 화각과 피사체의 확대 정도에 영향을 줍니다.',
    example: '같은 센서에서 24mm는 넓은 장면을, 200mm는 좁은 장면을 담습니다.',
    related: ['화각', '광각렌즈', '망원렌즈'],
  },
  {
    name: '화각',
    english: 'Angle of View',
    category: '렌즈와 광학',
    meaning: '카메라가 한 번에 담을 수 있는 장면의 각도 범위입니다.',
    example: '광각렌즈는 넓은 풍경을 담는 데 적합합니다.',
    related: ['초점거리', '크롭 팩터'],
  },
  {
    name: '심도',
    english: 'Depth of Field',
    category: '렌즈와 광학',
    meaning: '사진에서 초점이 맞은 것처럼 선명하게 보이는 거리의 범위입니다.',
    example: '인물 사진에서는 얕은 심도로 배경을 흐리게 표현할 수 있습니다.',
    related: ['조리개', '보케', '초점거리'],
  },
  {
    name: '보케',
    english: 'Bokeh',
    category: '렌즈와 광학',
    meaning: '초점이 맞지 않은 영역이 흐려지는 모양과 시각적 특성을 의미합니다.',
    example: '배경의 작은 조명이 부드러운 원형으로 표현될 수 있습니다.',
    related: ['심도', '조리개'],
  },
  {
    name: '단렌즈',
    english: 'Prime Lens',
    category: '렌즈와 광학',
    meaning: '초점거리가 고정된 렌즈입니다.',
    example: '50mm F1.8 렌즈는 대표적인 단렌즈입니다.',
    related: ['줌렌즈', '초점거리'],
  },
  {
    name: '줌렌즈',
    english: 'Zoom Lens',
    category: '렌즈와 광학',
    meaning: '일정 범위 안에서 초점거리를 변경할 수 있는 렌즈입니다.',
    example: '24-70mm 렌즈 하나로 광각부터 짧은 망원 영역까지 촬영할 수 있습니다.',
    related: ['단렌즈', '초점거리'],
  },
  {
    name: '광각렌즈',
    english: 'Wide-Angle Lens',
    category: '렌즈와 광학',
    meaning: '넓은 화각을 제공하는 렌즈입니다.',
    example: '풀프레임 기준 16mm나 24mm 렌즈는 풍경과 건축물 촬영에 활용됩니다.',
    related: ['화각', '초점거리'],
  },
  {
    name: '표준렌즈',
    english: 'Standard Lens',
    category: '렌즈와 광학',
    meaning: '비교적 자연스러운 원근 표현에 활용되는 표준 화각의 렌즈입니다.',
    example: '풀프레임 기준 50mm 렌즈가 대표적입니다.',
    related: ['광각렌즈', '망원렌즈'],
  },
  {
    name: '망원렌즈',
    english: 'Telephoto Lens',
    category: '렌즈와 광학',
    meaning: '좁은 화각으로 멀리 있는 피사체를 크게 담을 수 있는 렌즈입니다.',
    example: '70-200mm 렌즈는 스포츠와 동물 촬영에 활용됩니다.',
    related: ['초점거리', '화각'],
  },
  {
    name: '매크로렌즈',
    english: 'Macro Lens',
    category: '렌즈와 광학',
    meaning: '작은 피사체를 가까이에서 크게 촬영하도록 설계된 렌즈입니다.',
    example: '꽃이나 곤충의 세부적인 모습을 촬영할 수 있습니다.',
    related: ['초점거리', '심도'],
  },
  {
    name: 'AF',
    english: 'Auto Focus',
    category: '초점과 촬영 모드',
    meaning: '카메라가 자동으로 피사체에 초점을 맞추는 기능입니다.',
    example: '인물의 눈을 자동으로 인식하여 초점을 맞추는 기능이 있습니다.',
    related: ['MF', 'AF-S', 'AF-C'],
  },
  {
    name: 'MF',
    english: 'Manual Focus',
    category: '초점과 촬영 모드',
    meaning: '사용자가 직접 렌즈의 초점을 조절하는 방식입니다.',
    example: '자동초점이 어려운 상황이나 정밀한 접사 촬영에 활용됩니다.',
    related: ['AF', '포커스 피킹'],
  },
  {
    name: 'AF-S',
    english: 'Single Auto Focus',
    category: '초점과 촬영 모드',
    meaning: '한 번 초점을 맞춘 후 해당 초점을 유지하는 자동초점 방식입니다.',
    example: '풍경이나 움직이지 않는 피사체에 적합합니다.',
    related: ['AF-C', 'AF'],
  },
  {
    name: 'AF-C',
    english: 'Continuous Auto Focus',
    category: '초점과 촬영 모드',
    meaning: '움직이는 피사체에 맞추어 초점을 지속적으로 조절하는 방식입니다.',
    example: '달리는 동물이나 운동선수를 촬영할 때 활용합니다.',
    related: ['AF-S', 'AF'],
  },
  {
    name: '포커스 피킹',
    english: 'Focus Peaking',
    category: '초점과 촬영 모드',
    meaning: '초점이 맞은 것으로 판단되는 영역의 윤곽을 색상으로 표시하는 보조 기능입니다.',
    example: '수동 렌즈를 사용할 때 초점 확인에 도움을 줍니다.',
    related: ['MF'],
  },
  {
    name: 'P 모드',
    english: 'Program Auto',
    category: '초점과 촬영 모드',
    meaning: '카메라가 조리개와 셔터스피드를 자동으로 결정하는 촬영 모드입니다.',
    example: '일상에서 빠르게 사진을 촬영할 때 편리합니다.',
    related: ['A 모드', 'S 모드', 'M 모드'],
  },
  {
    name: 'A 모드',
    english: 'Aperture Priority / Av',
    category: '초점과 촬영 모드',
    meaning: '사용자가 조리개를 선택하면 카메라가 셔터스피드를 자동으로 조절하는 모드입니다.',
    example: '인물 촬영에서 배경 흐림 정도를 조절할 때 활용합니다.',
    related: ['조리개', 'M 모드'],
  },
  {
    name: 'S 모드',
    english: 'Shutter Priority / Tv',
    category: '초점과 촬영 모드',
    meaning: '사용자가 셔터스피드를 선택하면 카메라가 조리개를 자동으로 조절하는 모드입니다.',
    example: '움직이는 피사체의 동작을 표현할 때 활용합니다.',
    related: ['셔터스피드', 'M 모드'],
  },
  {
    name: 'M 모드',
    english: 'Manual Exposure',
    category: '초점과 촬영 모드',
    meaning: '사용자가 조리개와 셔터스피드를 직접 설정하는 촬영 모드입니다. ISO는 수동 또는 자동으로 설정할 수 있습니다.',
    example: '일정한 조명에서 여러 장의 사진을 동일한 노출로 촬영할 때 편리합니다.',
    related: ['조리개', '셔터스피드', 'ISO'],
  },
  {
    name: '화이트밸런스',
    english: 'White Balance / WB',
    category: '색감과 이미지',
    meaning: '조명에 따라 달라지는 색을 보정하여 원하는 색상으로 표현하는 기능입니다.',
    example: '전구 아래에서 사진이 지나치게 노랗게 나올 때 조절할 수 있습니다.',
    related: ['색온도', 'RAW'],
  },
  {
    name: '색온도',
    english: 'Color Temperature',
    category: '색감과 이미지',
    meaning: '광원의 색상 특성을 켈빈(K) 단위로 나타낸 값입니다.',
    example: '전구는 대체로 낮은 색온도, 흐린 하늘은 높은 색온도를 가집니다.',
    related: ['화이트밸런스'],
  },
  {
    name: 'RAW',
    english: 'RAW Image',
    category: '색감과 이미지',
    meaning: '이미지 센서에서 얻은 데이터를 비교적 많이 보존하는 이미지 파일 형식입니다.',
    example: '촬영 후 화이트밸런스와 밝기를 세밀하게 보정하기 좋습니다.',
    related: ['JPEG', '다이내믹 레인지'],
  },
  {
    name: 'JPEG',
    english: 'Joint Photographic Experts Group',
    category: '색감과 이미지',
    meaning: '이미지 데이터를 압축하여 저장하는 널리 사용되는 파일 형식입니다.',
    example: '사진을 바로 공유하거나 웹에 업로드하기 편리합니다.',
    related: ['RAW'],
  },
  {
    name: '다이내믹 레인지',
    english: 'Dynamic Range',
    category: '색감과 이미지',
    meaning: '카메라가 구분하여 기록할 수 있는 가장 어두운 영역과 밝은 영역 사이의 범위입니다.',
    example: '밝은 하늘과 어두운 건물을 동시에 촬영할 때 중요합니다.',
    related: ['하이라이트', '섀도우', 'HDR'],
  },
  {
    name: '노이즈',
    english: 'Image Noise',
    category: '색감과 이미지',
    meaning: '사진에 나타나는 불규칙한 밝기 또는 색상의 변화입니다.',
    example: '빛이 부족한 환경에서 촬영한 사진에 노이즈가 두드러질 수 있습니다.',
    related: ['ISO', '이미지 센서'],
  },
  {
    name: '채도',
    english: 'Saturation',
    category: '색감과 이미지',
    meaning: '색상이 얼마나 강하고 선명하게 표현되는지를 나타냅니다.',
    example: '채도를 높이면 색상이 더욱 강하게 표현됩니다.',
    related: ['대비', '화이트밸런스'],
  },
  {
    name: '대비',
    english: 'Contrast',
    category: '색감과 이미지',
    meaning: '사진에서 밝은 부분과 어두운 부분 등의 차이를 의미합니다.',
    example: '대비가 높은 흑백 사진은 명암 차이가 뚜렷하게 보입니다.',
    related: ['하이라이트', '섀도우'],
  },
  {
    name: '하이라이트',
    english: 'Highlights',
    category: '색감과 이미지',
    meaning: '사진에서 상대적으로 밝은 영역을 의미합니다.',
    example: '밝은 구름이나 햇빛을 받은 벽면이 해당합니다.',
    related: ['섀도우', '히스토그램'],
  },
  {
    name: '섀도우',
    english: 'Shadows',
    category: '색감과 이미지',
    meaning: '사진에서 상대적으로 어두운 영역을 의미합니다.',
    example: '건물의 그늘이나 어두운 실내 부분이 해당합니다.',
    related: ['하이라이트', '히스토그램'],
  },
  {
    name: 'HDR',
    english: 'High Dynamic Range',
    category: '색감과 이미지',
    meaning: '넓은 밝기 범위를 표현하는 이미지 기술입니다.',
    example: '서로 다른 노출의 사진을 합성해 밝은 하늘과 어두운 지면의 정보를 표현할 수 있습니다.',
    related: ['다이내믹 레인지', '노출'],
  },
  {
    name: '삼분할 구도',
    english: 'Rule of Thirds',
    category: '사진 구도와 조명',
    meaning: '화면을 가로와 세로로 각각 세 부분으로 나누고 주요 피사체를 선이나 교차점에 배치하는 구도입니다.',
    example: '풍경 사진에서 수평선을 화면 아래쪽 삼분할 선에 배치합니다.',
    related: ['중앙 구도', '리딩 라인'],
  },
  {
    name: '중앙 구도',
    english: 'Central Composition',
    category: '사진 구도와 조명',
    meaning: '주요 피사체를 화면 중앙에 배치하는 구도입니다.',
    example: '대칭적인 건축물이나 정면 인물 사진에 활용할 수 있습니다.',
    related: ['삼분할 구도', '대칭 구도'],
  },
  {
    name: '대칭 구도',
    english: 'Symmetrical Composition',
    category: '사진 구도와 조명',
    meaning: '화면의 양쪽에 균형 잡힌 형태를 배치하는 구도입니다.',
    example: '건축물의 복도나 물에 비친 반영을 촬영할 때 활용합니다.',
    related: ['중앙 구도'],
  },
  {
    name: '리딩 라인',
    english: 'Leading Lines',
    category: '사진 구도와 조명',
    meaning: '사진 속 선을 이용하여 감상자의 시선을 주요 피사체로 유도하는 구성입니다.',
    example: '길이나 철도 형태의 선을 이용해 화면에 깊이감을 표현합니다.',
    related: ['삼분할 구도'],
  },
  {
    name: '순광',
    english: 'Front Lighting',
    category: '사진 구도와 조명',
    meaning: '촬영자 뒤쪽에서 피사체를 향해 빛이 비치는 상태입니다.',
    example: '피사체의 색상과 세부 모습을 비교적 균일하게 표현할 수 있습니다.',
    related: ['역광', '측광 조명'],
  },
  {
    name: '역광',
    english: 'Backlighting',
    category: '사진 구도와 조명',
    meaning: '피사체 뒤쪽에서 카메라 방향으로 빛이 비치는 상태입니다.',
    example: '일몰을 배경으로 인물의 실루엣을 표현할 수 있습니다.',
    related: ['순광', '골든아워'],
  },
  {
    name: '측광 조명',
    english: 'Side Lighting',
    category: '사진 구도와 조명',
    meaning: '피사체의 옆쪽에서 빛이 비치는 조명 방식입니다.',
    example: '피사체의 입체감과 질감을 강조할 수 있습니다.',
    related: ['순광', '역광'],
  },
  {
    name: '측광',
    english: 'Metering',
    category: '사진 구도와 조명',
    meaning: '카메라가 장면의 밝기를 측정하여 적절한 노출을 판단하는 기능입니다.',
    example: '스팟 측광은 화면의 작은 영역을 중심으로 밝기를 측정합니다.',
    related: ['노출 보정', '노출'],
  },
  {
    name: '골든아워',
    english: 'Golden Hour',
    category: '사진 구도와 조명',
    meaning: '일출 직후나 일몰 직전의 부드럽고 따뜻한 빛이 나타나는 시간대입니다.',
    example: '따뜻한 분위기의 인물과 풍경 사진에 활용됩니다.',
    related: ['블루아워', '역광'],
  },
  {
    name: '블루아워',
    english: 'Blue Hour',
    category: '사진 구도와 조명',
    meaning: '일출 전이나 일몰 후 하늘에 푸른빛이 두드러지는 시간대입니다.',
    example: '푸른 하늘과 도시 조명을 함께 촬영할 수 있습니다.',
    related: ['골든아워', '장노출'],
  },
  {
    name: '35mm 필름',
    english: '135 Film',
    category: '필름 사진',
    meaning: '폭이 35mm인 대표적인 사진용 필름 규격입니다.',
    example: 'Nikon FM2와 Canon AE-1은 35mm 필름을 사용하는 카메라입니다.',
    related: ['120 필름', '필름 감도'],
  },
  {
    name: '120 필름',
    english: '120 Roll Film',
    category: '필름 사진',
    meaning: '중형 필름카메라에 널리 사용되는 롤필름 규격입니다.',
    example: '6×6 또는 6×7 등 카메라에 따라 다양한 화면 크기로 촬영합니다.',
    related: ['35mm 필름'],
  },
  {
    name: '필름 감도',
    english: 'Film Speed',
    category: '필름 사진',
    meaning: '필름이 빛에 얼마나 민감하게 반응하는지를 나타냅니다.',
    example: 'ISO 100은 밝은 환경에서, ISO 400은 다양한 일상 환경에서 활용하기 좋습니다.',
    related: ['ISO', '필름 입자'],
  },
  {
    name: '네거티브 필름',
    english: 'Negative Film',
    category: '필름 사진',
    meaning: '현상 후 밝기나 색상이 원래 장면과 반전된 형태로 기록되는 필름입니다.',
    example: 'Kodak Gold 200과 Portra 400이 대표적인 컬러 네거티브 필름입니다.',
    related: ['슬라이드 필름', '현상'],
  },
  {
    name: '슬라이드 필름',
    english: 'Reversal / Slide Film',
    category: '필름 사진',
    meaning: '현상 후 원래 장면과 같은 방향의 밝기와 색상을 확인할 수 있는 필름입니다.',
    example: 'Fujifilm Velvia 50이 대표적인 슬라이드 필름입니다.',
    related: ['네거티브 필름', 'E-6'],
  },
  {
    name: '현상',
    english: 'Film Development',
    category: '필름 사진',
    meaning: '촬영된 필름의 잠상을 화학적 처리를 통해 확인할 수 있는 이미지로 만드는 과정입니다.',
    example: '촬영을 마친 필름을 전문 현상소에 맡길 수 있습니다.',
    related: ['인화', 'C-41', 'E-6'],
  },
  {
    name: '인화',
    english: 'Photo Printing',
    category: '필름 사진',
    meaning: '사진 이미지를 종이 등의 매체에 출력하는 과정입니다.',
    example: '현상한 필름의 사진을 종이 사진으로 제작합니다.',
    related: ['현상', '필름 스캔'],
  },
  {
    name: '필름 스캔',
    english: 'Film Scanning',
    category: '필름 사진',
    meaning: '현상된 필름을 디지털 이미지로 변환하는 과정입니다.',
    example: '필름 사진을 스마트폰이나 컴퓨터에서 확인할 수 있게 합니다.',
    related: ['현상', '인화'],
  },
  {
    name: '필름 입자',
    english: 'Film Grain',
    category: '필름 사진',
    meaning: '필름 이미지에서 나타나는 특유의 입자감입니다.',
    example: '입자감이 두드러지는 필름은 거친 아날로그 분위기를 표현할 수 있습니다.',
    related: ['필름 감도'],
  },
  {
    name: '증감현상',
    english: 'Push Processing',
    category: '필름 사진',
    meaning: '일반적인 현상 조건보다 현상 정도를 높여 부족한 노출 등을 보완하는 처리 방식입니다.',
    example: 'ISO 400 필름을 EI 800으로 촬영한 뒤 현상소에 증감현상을 요청하는 경우입니다.',
    related: ['현상', '필름 감도'],
  },
  {
    name: 'C-41',
    english: 'C-41 Process',
    category: '필름 사진',
    meaning: '컬러 네거티브 필름에 널리 사용되는 표준 현상 방식입니다.',
    example: 'Kodak Gold 200의 현상에 사용됩니다.',
    related: ['네거티브 필름', '현상'],
  },
  {
    name: 'E-6',
    english: 'E-6 Process',
    category: '필름 사진',
    meaning: '컬러 슬라이드 필름에 사용되는 표준 현상 방식입니다.',
    example: 'Kodak Ektachrome E100의 현상에 사용됩니다.',
    related: ['슬라이드 필름', '현상'],
  },
  {
    name: 'ND 필터',
    english: 'Neutral Density Filter',
    category: '카메라 장비',
    meaning: '렌즈로 들어오는 빛의 양을 줄이는 필터입니다.',
    example: '밝은 낮에도 긴 셔터 시간을 활용하고 싶을 때 사용합니다.',
    related: ['장노출', '셔터스피드'],
  },
  {
    name: 'CPL 필터',
    english: 'Circular Polarizing Filter',
    category: '카메라 장비',
    meaning: '특정 방향의 편광을 줄여 반사광 등을 조절하는 필터입니다.',
    example: '물이나 유리 표면의 반사를 줄이는 데 활용할 수 있습니다.',
    related: ['ND 필터'],
  },
  {
    name: 'UV 필터',
    english: 'Ultraviolet Filter',
    category: '카메라 장비',
    meaning: '자외선의 영향을 줄이는 필터입니다. 현대 디지털카메라에서는 렌즈 보호 목적으로도 사용됩니다.',
    example: '렌즈 앞면을 먼지와 오염으로부터 보호하는 용도로 사용합니다.',
    related: ['ND 필터', 'CPL 필터'],
  },
  {
    name: '삼각대',
    english: 'Tripod',
    category: '카메라 장비',
    meaning: '카메라를 안정적으로 고정하는 세 개의 다리를 가진 장비입니다.',
    example: '장노출이나 일정한 구도를 유지하는 촬영에 활용합니다.',
    related: ['장노출', '손떨림 보정'],
  },
  {
    name: '플래시',
    english: 'Flash / Speedlight',
    category: '카메라 장비',
    meaning: '짧은 순간에 빛을 발생시켜 촬영 장면을 밝히는 장비입니다.',
    example: '어두운 실내에서 인물에게 보조광을 제공할 수 있습니다.',
    related: ['순광', '측광 조명'],
  },
  {
    name: '렌즈 마운트',
    english: 'Lens Mount',
    category: '카메라 장비',
    meaning: '카메라 본체와 렌즈를 연결하는 규격입니다.',
    example: 'Sony E, Canon RF, Nikon Z, Fujifilm X 마운트 등이 있습니다.',
    related: ['마운트 어댑터'],
  },
  {
    name: '마운트 어댑터',
    english: 'Mount Adapter',
    category: '카메라 장비',
    meaning: '서로 다른 마운트의 카메라와 렌즈를 연결하는 장비입니다. 모든 조합이 호환되는 것은 아닙니다.',
    example: '호환 어댑터를 사용해 일부 DSLR 렌즈를 미러리스에 장착할 수 있습니다.',
    related: ['렌즈 마운트'],
  },
  {
    name: '손떨림 보정',
    english: 'Image Stabilization',
    category: '카메라 장비',
    meaning: '촬영 중 카메라의 흔들림으로 발생하는 이미지 흐림을 줄이는 기능입니다.',
    example: '렌즈 내부 보정이나 센서 이동 방식의 보정이 있습니다.',
    related: ['IBIS', '셔터스피드'],
  },
  {
    name: 'IBIS',
    english: 'In-Body Image Stabilization',
    category: '카메라 장비',
    meaning: '카메라 본체 내부에서 이미지 센서를 움직여 흔들림을 보정하는 방식입니다.',
    example: '손떨림 보정 기능이 없는 렌즈를 사용할 때도 도움이 될 수 있습니다.',
    related: ['손떨림 보정'],
  },
]

const STORAGE_KEY = 'photoshoot-dictionary-favorites'

function LearningPage(_props: Props) {
  const [category, setCategory] = useState('전체')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Term | null>(null)

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      )

      return Array.isArray(saved)
        ? saved.filter((item) => typeof item === 'string')
        : []
    } catch {
      return []
    }
  })

  function toggleFavorite(name: string) {
    const next = favorites.includes(name)
      ? favorites.filter((item) => item !== name)
      : [...favorites, name]

    setFavorites(next)

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next)
      )
    } catch {
      // 저장소 접근이 제한된 경우
    }
  }

  function changeCategory(value: string) {
    setCategory(value)
    setSelected(null)
    setQuery('')
  }

  function openTerm(term: Term) {
    setSelected(term)

    window.setTimeout(() => {
      document
        .getElementById('ps-dict-detail')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    }, 50)
  }

  const filtered = terms.filter((term) => {
    const keyword = query.trim().toLowerCase()

    const categoryMatch =
      category === '전체' ||
      (category === '즐겨찾기'
        ? favorites.includes(term.name)
        : term.category === category)

    const searchMatch = [
      term.name,
      term.english,
      term.meaning,
      ...term.related,
    ].some((value) =>
      value.toLowerCase().includes(keyword)
    )

    return categoryMatch && searchMatch
  })

  return (
    <div className="ps-dictionary">
      <style>{`
        .ps-dictionary {
          --gold: #c9a76b;
          --ivory: #f1e8d7;
          --muted: #a69b88;
          width: 100%;
          color: var(--ivory);
          padding-bottom: 50px;
        }

        .ps-dictionary * {
          box-sizing: border-box;
        }

        .ps-dict-hero {
          padding: 36px;
          background: linear-gradient(
            120deg, #2b2418, #191711
          );
          border: 1px solid #443b2c;
          border-radius: 12px;
          margin-bottom: 24px;
        }

        .ps-dict-label {
          color: var(--gold);
          font-size: 11px;
          letter-spacing: 3px;
        }

        .ps-dict-hero h1 {
          color: var(--ivory);
          font-size: clamp(26px, 3vw, 38px);
          font-weight: 500;
          margin: 16px 0;
        }

        .ps-dict-hero p {
          color: var(--muted);
          line-height: 1.8;
          margin: 0;
        }

        .ps-dict-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 24px;
          color: var(--gold);
          font-size: 13px;
        }

        .ps-dict-search {
          width: 100%;
          padding: 17px 20px;
          background: #1d1913;
          color: var(--ivory);
          border: 1px solid #504431;
          border-radius: 10px;
          font-size: 15px;
          outline: none;
          margin-bottom: 22px;
        }

        .ps-dict-search:focus {
          border-color: var(--gold);
        }

        .ps-dict-categories {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 24px;
        }

        .ps-dict-category {
          padding: 22px;
          text-align: left;
          border: 1px solid #41392c;
          border-radius: 10px;
          background: #1c1913;
          color: var(--ivory);
          cursor: pointer;
          transition: .2s;
        }

        .ps-dict-category:hover,
        .ps-dict-category.active {
          border-color: var(--gold);
          background: #342a1b;
        }

        .ps-dict-category-icon {
          color: var(--gold);
          font-size: 27px;
          margin-bottom: 15px;
        }

        .ps-dict-category strong {
          display: block;
          font-size: 17px;
          margin-bottom: 8px;
        }

        .ps-dict-category small {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.6;
        }

        .ps-dict-category-count {
          display: block;
          color: var(--gold);
          font-size: 11px;
          margin-top: 15px;
        }

        .ps-dict-toolbar {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
          margin: 25px 0;
        }

        .ps-dict-button {
          border: 1px solid #54462f;
          border-radius: 7px;
          background: #242019;
          color: var(--gold);
          padding: 10px 15px;
          cursor: pointer;
          font-size: 13px;
        }

        .ps-dict-button.active {
          background: #59462b;
          color: #f3d9a4;
          border-color: var(--gold);
        }

        .ps-dict-count {
          margin-left: auto;
          font-size: 13px;
          color: var(--muted);
        }

        .ps-dict-list {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .ps-dict-card {
          background: #1c1913;
          border: 1px solid #40382a;
          border-radius: 10px;
          padding: 22px;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .ps-dict-card:hover {
          border-color: #806a45;
        }

        .ps-dict-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .ps-dict-tag {
          color: var(--gold);
          font-size: 11px;
        }

        .ps-dict-star {
          background: transparent;
          border: 0;
          color: #8b7b61;
          font-size: 25px;
          cursor: pointer;
          padding: 2px 5px;
        }

        .ps-dict-star.saved {
          color: #e1b96e;
        }

        .ps-dict-card h3 {
          font-size: 23px;
          color: var(--ivory);
          margin: 15px 0 6px;
        }

        .ps-dict-english {
          font-size: 12px;
          color: var(--gold);
          overflow-wrap: anywhere;
        }

        .ps-dict-card p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.9;
          margin: 18px 0;
        }

        .ps-dict-card .ps-dict-button {
          margin-top: auto;
          width: 100%;
        }

        .ps-dict-detail {
          scroll-margin-top: 25px;
          background: #201c14;
          border: 1px solid #76603c;
          border-radius: 12px;
          padding: 30px;
          margin-bottom: 25px;
        }

        .ps-dict-detail h2 {
          font-size: 32px;
          color: var(--ivory);
          margin: 18px 0 8px;
        }

        .ps-dict-detail h4 {
          color: var(--gold);
          font-size: 14px;
          margin: 0 0 12px;
        }

        .ps-dict-detail p {
          color: #d5cbb8;
          font-size: 15px;
          line-height: 1.9;
          margin: 0;
        }

        .ps-dict-detail-section {
          border-top: 1px solid #40372a;
          margin-top: 24px;
          padding-top: 24px;
        }

        .ps-dict-related {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ps-dict-empty {
          text-align: center;
          padding: 65px 20px;
          border: 1px dashed #4b402f;
          border-radius: 12px;
          color: var(--muted);
        }

        @media (max-width: 1100px) {
          .ps-dict-categories,
          .ps-dict-list {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .ps-dict-categories {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .ps-dict-list {
            grid-template-columns: 1fr;
          }

          .ps-dict-hero,
          .ps-dict-detail {
            padding: 22px;
          }

          .ps-dict-category {
            padding: 16px;
          }

          .ps-dict-category strong {
            font-size: 15px;
          }
        }
      `}</style>

      <section className="ps-dict-hero">
        <div className="ps-dict-label">
          PHOTO DICTIONARY
        </div>

        <h1>사진을 이해하는 첫걸음.</h1>

        <p>
          카메라의 기본 원리부터 렌즈, 필름,
          전문 촬영 용어까지.
          <br />
          어려운 사진 용어를 쉽고 정확하게 알아보세요.
        </p>

        <div className="ps-dict-stats">
          <span>8개 전문 카테고리</span>
          <span>{terms.length}개 사진 용어</span>
          <span>{favorites.length}개 즐겨찾기</span>
        </div>
      </section>

      <input
        className="ps-dict-search"
        placeholder="⌕ 조리개, ISO, RAW 등 궁금한 용어를 검색하세요."
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setCategory('전체')
          setSelected(null)
        }}
      />

      {!query && category === '전체' && (
        <div className="ps-dict-categories">
          {categories.map((item) => (
            <button
              type="button"
              className="ps-dict-category"
              key={item.name}
              onClick={() => changeCategory(item.name)}
            >
              <div className="ps-dict-category-icon">
                {item.icon}
              </div>

              <strong>{item.name}</strong>

              <small>{item.desc}</small>

              <span className="ps-dict-category-count">
                {
                  terms.filter(
                    (term) => term.category === item.name
                  ).length
                }개 용어
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="ps-dict-toolbar">
        <button
          type="button"
          className={
            category === '전체'
              ? 'ps-dict-button active'
              : 'ps-dict-button'
          }
          onClick={() => changeCategory('전체')}
        >
          전체 용어
        </button>

        <button
          type="button"
          className={
            category === '즐겨찾기'
              ? 'ps-dict-button active'
              : 'ps-dict-button'
          }
          onClick={() => changeCategory('즐겨찾기')}
        >
          ★ 즐겨찾기 ({favorites.length})
        </button>

        {category !== '전체' &&
          category !== '즐겨찾기' && (
            <button
              type="button"
              className="ps-dict-button active"
              onClick={() => changeCategory('전체')}
            >
              {category} ×
            </button>
          )}

        <span className="ps-dict-count">
          {filtered.length}개 용어
        </span>
      </div>

      {selected && (
        <section
          className="ps-dict-detail"
          id="ps-dict-detail"
        >
          <div className="ps-dict-card-top">
            <span className="ps-dict-label">
              {selected.category}
            </span>

            <div>
              <button
                type="button"
                aria-label="즐겨찾기"
                className={
                  favorites.includes(selected.name)
                    ? 'ps-dict-star saved'
                    : 'ps-dict-star'
                }
                onClick={() =>
                  toggleFavorite(selected.name)
                }
              >
                {favorites.includes(selected.name)
                  ? '★'
                  : '☆'}
              </button>

              <button
                type="button"
                className="ps-dict-button"
                onClick={() => setSelected(null)}
              >
                닫기 ×
              </button>
            </div>
          </div>

          <h2>{selected.name}</h2>

          <div className="ps-dict-english">
            {selected.english}
          </div>

          <div className="ps-dict-detail-section">
            <h4>01. 용어의 의미</h4>
            <p>{selected.meaning}</p>
          </div>

          <div className="ps-dict-detail-section">
            <h4>02. 실제 촬영 활용 예시</h4>
            <p>{selected.example}</p>
          </div>

          <div className="ps-dict-detail-section">
            <h4>03. 관련 용어</h4>

            <div className="ps-dict-related">
              {selected.related.map((name) => (
                <button
                  type="button"
                  key={name}
                  className="ps-dict-button"
                  onClick={() => {
                    const next = terms.find(
                      (term) => term.name === name
                    )

                    if (next) openTerm(next)
                  }}
                >
                  {name} →
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {filtered.length === 0 ? (
        <div className="ps-dict-empty">
          {category === '즐겨찾기'
            ? '아직 즐겨찾기에 추가한 용어가 없습니다.'
            : '검색 결과가 없습니다. 다른 용어를 검색해 보세요.'}
        </div>
      ) : (
        <div className="ps-dict-list">
          {filtered.map((term) => (
            <article
              className="ps-dict-card"
              key={term.name}
            >
              <div className="ps-dict-card-top">
                <span className="ps-dict-tag">
                  {term.category}
                </span>

                <button
                  type="button"
                  aria-label={`${term.name} 즐겨찾기`}
                  className={
                    favorites.includes(term.name)
                      ? 'ps-dict-star saved'
                      : 'ps-dict-star'
                  }
                  onClick={() =>
                    toggleFavorite(term.name)
                  }
                >
                  {favorites.includes(term.name)
                    ? '★'
                    : '☆'}
                </button>
              </div>

              <h3>{term.name}</h3>

              <div className="ps-dict-english">
                {term.english}
              </div>

              <p>{term.meaning}</p>

              <button
                type="button"
                className="ps-dict-button"
                onClick={() => openTerm(term)}
              >
                자세히 알아보기 →
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default LearningPage
