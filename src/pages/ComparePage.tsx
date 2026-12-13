
import { useState } from 'react'
import type { MenuId } from '../App'

type Props = {
  onMove?: (menu: MenuId) => void
}

type Question = {
  id: string
  title: string
  description: string
  options: string[]
  multiple: boolean
}

type Camera = {
  name: string
  brand: string
  type: string
  sensor: string
  price: number
  lens: string
  portraitLens: string
  landscapeLens: string
  teleLens: string
  tags: string[]
  description: string
}

const questions: Question[] = [
  {
    id: 'subject',
    title: '주로 무엇을 촬영하나요?',
    description: '평소 즐겨 촬영하는 대상을 선택하세요.',
    options: [
      '인물', '풍경', '여행', '일상',
      '야경', '건축물', '음식', '동물',
      '스포츠', '꽃과 자연', '기타',
    ],
    multiple: true,
  },
  {
    id: 'color',
    title: '어떤 색감을 좋아하나요?',
    description: '좋아하는 사진의 분위기를 선택하세요.',
    options: [
      '따뜻한 색감', '차가운 색감',
      '빈티지', '자연스러운 색감',
      '선명한 색감', '흑백', '파스텔',
      '영화 같은 색감', '기타',
    ],
    multiple: true,
  },
  {
    id: 'style',
    title: '어떤 촬영 스타일을 선호하나요?',
    description: '표현하고 싶은 사진의 느낌을 선택하세요.',
    options: [
      '감성 사진', '스냅사진',
      '다큐멘터리', '전문적인 사진',
      '영화 같은 사진', '기타',
    ],
    multiple: true,
  },
  {
    id: 'type',
    title: '어떤 종류의 카메라를 원하나요?',
    description: '사용하고 싶은 카메라 종류를 선택하세요.',
    options: [
      '미러리스', 'DSLR',
      '디지털카메라', '필름카메라',
      '상관없음', '기타',
    ],
    multiple: false,
  },
  {
    id: 'budget',
    title: '카메라 예산은 얼마인가요?',
    description: '카메라 본체 기준 예산을 선택하세요.',
    options: [
      '50만 원 이하', '50~100만 원',
      '100~200만 원', '200~300만 원',
      '300만 원 이상', '상관없음', '기타',
    ],
    multiple: false,
  },
  {
    id: 'level',
    title: '촬영 경험은 어느 정도인가요?',
    description: '현재 자신의 촬영 경험을 선택하세요.',
    options: [
      '입문자', '초급자', '중급자',
      '전문가', '기타',
    ],
    multiple: false,
  },
  {
    id: 'feature',
    title: '어떤 기능을 중요하게 생각하나요?',
    description: '카메라를 고를 때 중요한 요소입니다.',
    options: [
      '휴대성', '화질', '자동초점',
      '손떨림 보정', '야간 촬영',
      '영상 촬영', '조작 편의성',
      '디자인', '기타',
    ],
    multiple: true,
  },
  {
    id: 'brand',
    title: '선호하는 브랜드가 있나요?',
    description: '좋아하는 카메라 브랜드를 선택하세요.',
    options: [
      '캐논', '니콘', '소니', '후지필름',
      '라이카', '파나소닉', '올림푸스',
      '펜탁스', '상관없음', '기타',
    ],
    multiple: true,
  },
]

const cameras: Camera[] = [
  {
    name: 'Fujifilm X-T30 II',
    brand: '후지필름',
    type: '미러리스',
    sensor: 'APS-C',
    price: 110,
    lens: 'XF 18-55mm F2.8-4',
    portraitLens: 'XF 56mm F1.2 R WR',
    landscapeLens: 'XF 10-24mm F4 R OIS WR',
    teleLens: 'XF 70-300mm F4-5.6',
    tags: [
      '여행', '일상', '빈티지', '감성 사진',
      '따뜻한 색감', '휴대성', '스냅사진',
      '입문자', '초급자', '디자인',
    ],
    description: '필름 시뮬레이션과 클래식한 디자인이 특징인 카메라입니다.',
  },
  {
    name: 'Fujifilm X-T5',
    brand: '후지필름',
    type: '미러리스',
    sensor: 'APS-C',
    price: 230,
    lens: 'XF 16-50mm F2.8-4.8',
    portraitLens: 'XF 56mm F1.2 R WR',
    landscapeLens: 'XF 10-24mm F4',
    teleLens: 'XF 100-400mm F4.5-5.6',
    tags: [
      '풍경', '여행', '인물', '빈티지',
      '화질', '손떨림 보정', '중급자',
      '전문가', '감성 사진', '디자인',
    ],
    description: '고해상도 센서와 다양한 필름 시뮬레이션을 제공합니다.',
  },
  {
    name: 'Fujifilm X100VI',
    brand: '후지필름',
    type: '디지털카메라',
    sensor: 'APS-C',
    price: 220,
    lens: '23mm F2 고정 렌즈',
    portraitLens: '23mm F2 고정 렌즈',
    landscapeLens: '23mm F2 고정 렌즈',
    teleLens: '렌즈 교환 불가',
    tags: [
      '일상', '여행', '스냅사진',
      '빈티지', '감성 사진', '휴대성',
      '따뜻한 색감', '디자인',
    ],
    description: '고정 렌즈와 필름 시뮬레이션을 갖춘 프리미엄 콤팩트 카메라입니다.',
  },
  {
    name: 'Sony A6400',
    brand: '소니',
    type: '미러리스',
    sensor: 'APS-C',
    price: 90,
    lens: 'E 18-135mm F3.5-5.6 OSS',
    portraitLens: 'E 50mm F1.8 OSS',
    landscapeLens: 'E 11mm F1.8',
    teleLens: 'E 70-350mm F4.5-6.3 G OSS',
    tags: [
      '여행', '일상', '인물', '동물',
      '자동초점', '휴대성', '영상 촬영',
      '입문자', '초급자',
    ],
    description: '빠른 자동초점과 휴대성이 장점인 APS-C 카메라입니다.',
  },
  {
    name: 'Sony A6700',
    brand: '소니',
    type: '미러리스',
    sensor: 'APS-C',
    price: 190,
    lens: 'E 18-135mm F3.5-5.6 OSS',
    portraitLens: 'E 50mm F1.8 OSS',
    landscapeLens: 'E 11mm F1.8',
    teleLens: 'E 70-350mm F4.5-6.3 G OSS',
    tags: [
      '스포츠', '동물', '여행', '자동초점',
      '영상 촬영', '손떨림 보정', '중급자',
    ],
    description: '피사체 인식 자동초점과 영상 촬영에 강점이 있습니다.',
  },
  {
    name: 'Sony A7 IV',
    brand: '소니',
    type: '미러리스',
    sensor: '풀프레임',
    price: 270,
    lens: 'FE 24-105mm F4 G OSS',
    portraitLens: 'FE 85mm F1.8',
    landscapeLens: 'FE 16-35mm F4 PZ G',
    teleLens: 'FE 70-200mm F4 G OSS II',
    tags: [
      '인물', '풍경', '야경', '화질',
      '자동초점', '영상 촬영', '전문가',
      '손떨림 보정', '자연스러운 색감',
    ],
    description: '사진과 영상에 모두 활용하기 좋은 풀프레임 카메라입니다.',
  },
  {
    name: 'Canon EOS R50',
    brand: '캐논',
    type: '미러리스',
    sensor: 'APS-C',
    price: 80,
    lens: 'RF-S 18-45mm F4.5-6.3',
    portraitLens: 'RF 50mm F1.8 STM',
    landscapeLens: 'RF-S 10-18mm F4.5-6.3',
    teleLens: 'RF-S 55-210mm F5-7.1',
    tags: [
      '인물', '일상', '음식', '여행',
      '입문자', '초급자', '자동초점',
      '조작 편의성', '휴대성',
    ],
    description: '가볍고 사용하기 편리한 입문용 미러리스입니다.',
  },
  {
    name: 'Canon EOS R7',
    brand: '캐논',
    type: '미러리스',
    sensor: 'APS-C',
    price: 180,
    lens: 'RF-S 18-150mm F3.5-6.3',
    portraitLens: 'RF 50mm F1.8 STM',
    landscapeLens: 'RF-S 10-18mm F4.5-6.3',
    teleLens: 'RF 100-400mm F5.6-8',
    tags: [
      '스포츠', '동물', '자동초점',
      '손떨림 보정', '중급자',
      '전문가', '꽃과 자연',
    ],
    description: '빠른 연속 촬영과 피사체 추적에 적합합니다.',
  },
  {
    name: 'Canon EOS R6 Mark II',
    brand: '캐논',
    type: '미러리스',
    sensor: '풀프레임',
    price: 280,
    lens: 'RF 24-105mm F4 L IS USM',
    portraitLens: 'RF 85mm F2 MACRO IS STM',
    landscapeLens: 'RF 15-35mm F2.8 L',
    teleLens: 'RF 70-200mm F2.8 L',
    tags: [
      '인물', '야경', '스포츠', '동물',
      '자동초점', '화질', '영상 촬영',
      '전문가', '야간 촬영', '손떨림 보정',
    ],
    description: '인물과 움직이는 피사체 촬영에 두루 활용할 수 있습니다.',
  },
  {
    name: 'Nikon Z fc',
    brand: '니콘',
    type: '미러리스',
    sensor: 'APS-C',
    price: 110,
    lens: 'NIKKOR Z DX 16-50mm',
    portraitLens: 'NIKKOR Z 40mm F2',
    landscapeLens: 'NIKKOR Z DX 12-28mm PZ',
    teleLens: 'NIKKOR Z DX 50-250mm',
    tags: [
      '빈티지', '일상', '여행',
      '감성 사진', '디자인',
      '스냅사진', '휴대성', '입문자',
    ],
    description: '클래식한 외관과 디지털 촬영 편의성을 결합한 모델입니다.',
  },
  {
    name: 'Nikon Z f',
    brand: '니콘',
    type: '미러리스',
    sensor: '풀프레임',
    price: 250,
    lens: 'NIKKOR Z 24-70mm F4 S',
    portraitLens: 'NIKKOR Z 85mm F1.8 S',
    landscapeLens: 'NIKKOR Z 14-30mm F4 S',
    teleLens: 'NIKKOR Z 70-180mm F2.8',
    tags: [
      '인물', '야경', '빈티지', '흑백',
      '감성 사진', '디자인', '화질',
      '손떨림 보정', '중급자',
    ],
    description: '레트로 디자인과 풀프레임 센서를 갖춘 카메라입니다.',
  },
  {
    name: 'Nikon D750',
    brand: '니콘',
    type: 'DSLR',
    sensor: '풀프레임',
    price: 65,
    lens: 'AF-S 24-85mm F3.5-4.5G VR',
    portraitLens: 'AF-S 85mm F1.8G',
    landscapeLens: 'AF-S 16-35mm F4G VR',
    teleLens: 'AF-S 70-200mm F4G VR',
    tags: [
      '인물', '풍경', '야경', '화질',
      '자연스러운 색감', '중급자',
    ],
    description: '중고 시장에서 찾아볼 수 있는 풀프레임 DSLR입니다.',
  },
  {
    name: 'Canon EOS 80D',
    brand: '캐논',
    type: 'DSLR',
    sensor: 'APS-C',
    price: 45,
    lens: 'EF-S 18-135mm IS USM',
    portraitLens: 'EF 50mm F1.8 STM',
    landscapeLens: 'EF-S 10-18mm IS STM',
    teleLens: 'EF-S 55-250mm IS STM',
    tags: [
      '인물', '일상', '여행',
      '입문자', '초급자', '조작 편의성',
    ],
    description: '다양한 EF 및 EF-S 렌즈를 사용할 수 있는 DSLR입니다.',
  },
  {
    name: 'Panasonic Lumix S5 II',
    brand: '파나소닉',
    type: '미러리스',
    sensor: '풀프레임',
    price: 220,
    lens: 'Lumix S 20-60mm F3.5-5.6',
    portraitLens: 'Lumix S 85mm F1.8',
    landscapeLens: 'Lumix S 18mm F1.8',
    teleLens: 'Lumix S 70-300mm',
    tags: [
      '영상 촬영', '영화 같은 사진',
      '영화 같은 색감', '손떨림 보정',
      '야경', '중급자', '전문가',
    ],
    description: '영상 기능과 손떨림 보정에 강점을 가진 모델입니다.',
  },
  {
    name: 'Olympus OM-D E-M10 IV',
    brand: '올림푸스',
    type: '미러리스',
    sensor: '마이크로포서드',
    price: 75,
    lens: 'M.Zuiko 14-42mm EZ',
    portraitLens: 'M.Zuiko 45mm F1.8',
    landscapeLens: 'M.Zuiko 9-18mm',
    teleLens: 'M.Zuiko 40-150mm F4-5.6',
    tags: [
      '여행', '일상', '휴대성',
      '입문자', '디자인', '손떨림 보정',
    ],
    description: '작고 가벼운 여행용 카메라입니다.',
  },
  {
    name: 'Ricoh GR III',
    brand: '리코',
    type: '디지털카메라',
    sensor: 'APS-C',
    price: 140,
    lens: '18.3mm F2.8 고정 렌즈',
    portraitLens: '18.3mm F2.8 고정 렌즈',
    landscapeLens: '18.3mm F2.8 고정 렌즈',
    teleLens: '렌즈 교환 불가',
    tags: [
      '일상', '여행', '스냅사진',
      '흑백', '휴대성', '감성 사진',
    ],
    description: '거리 사진과 일상 스냅에 적합한 고정 렌즈 카메라입니다.',
  },
  {
    name: 'Nikon FM2',
    brand: '니콘',
    type: '필름카메라',
    sensor: '35mm 필름',
    price: 45,
    lens: 'Nikkor AI-S 50mm F1.8',
    portraitLens: 'Nikkor AI-S 85mm F2',
    landscapeLens: 'Nikkor AI-S 28mm F2.8',
    teleLens: 'Nikkor AI-S 135mm F2.8',
    tags: [
      '빈티지', '흑백', '풍경', '인물',
      '감성 사진', '디자인', '중급자',
    ],
    description: '기계식 셔터를 사용하는 클래식 수동 필름카메라입니다.',
  },
  {
    name: 'Canon AE-1 Program',
    brand: '캐논',
    type: '필름카메라',
    sensor: '35mm 필름',
    price: 35,
    lens: 'Canon FD 50mm F1.8',
    portraitLens: 'Canon FD 85mm F1.8',
    landscapeLens: 'Canon FD 28mm F2.8',
    teleLens: 'Canon FD 135mm F3.5',
    tags: [
      '빈티지', '일상', '인물',
      '따뜻한 색감', '감성 사진',
      '입문자', '초급자',
    ],
    description: '프로그램 자동노출을 지원하는 클래식 필름카메라입니다.',
  },
  {
    name: 'Pentax K1000',
    brand: '펜탁스',
    type: '필름카메라',
    sensor: '35mm 필름',
    price: 30,
    lens: 'SMC Pentax-M 50mm F1.7',
    portraitLens: 'SMC Pentax-M 85mm F2',
    landscapeLens: 'SMC Pentax-M 28mm F2.8',
    teleLens: 'SMC Pentax-M 135mm F3.5',
    tags: [
      '빈티지', '흑백', '일상',
      '입문자', '감성 사진', '디자인',
    ],
    description: '수동 노출과 초점을 배우기 좋은 필름카메라입니다.',
  },
  {
    name: 'Olympus OM-1',
    brand: '올림푸스',
    type: '필름카메라',
    sensor: '35mm 필름',
    price: 35,
    lens: 'Zuiko 50mm F1.8',
    portraitLens: 'Zuiko 85mm F2',
    landscapeLens: 'Zuiko 28mm F2.8',
    teleLens: 'Zuiko 135mm F3.5',
    tags: [
      '여행', '일상', '빈티지',
      '휴대성', '감성 사진', '디자인',
    ],
    description: '작고 가벼운 클래식 수동 필름카메라입니다.',
  },
  {
    name: 'Leica M6',
    brand: '라이카',
    type: '필름카메라',
    sensor: '35mm 필름',
    price: 750,
    lens: 'Summicron-M 35mm F2',
    portraitLens: 'Summicron-M 75mm F2',
    landscapeLens: 'Elmarit-M 28mm F2.8',
    teleLens: 'Elmarit-M 90mm F2.8',
    tags: [
      '스냅사진', '흑백', '빈티지',
      '다큐멘터리', '전문가', '디자인',
    ],
    description: '거리 사진에 많이 활용되는 레인지파인더 필름카메라입니다.',
  },
]

const films = [
  {
    name: 'Kodak Gold 200',
    iso: 200,
    type: '컬러 네거티브',
    color: '#cfa548',
    tags: [
      '따뜻한 색감', '빈티지',
      '여행', '일상', '감성 사진',
    ],
    description: '따뜻하고 친근한 분위기의 일상 사진에 적합합니다.',
  },
  {
    name: 'Kodak Portra 400',
    iso: 400,
    type: '컬러 네거티브',
    color: '#d9b59b',
    tags: [
      '인물', '파스텔', '자연스러운 색감',
      '감성 사진', '따뜻한 색감',
    ],
    description: '부드러운 피부색과 자연스러운 색 표현이 특징입니다.',
  },
  {
    name: 'Kodak Ektar 100',
    iso: 100,
    type: '컬러 네거티브',
    color: '#b84c3e',
    tags: [
      '풍경', '선명한 색감',
      '건축물', '꽃과 자연', '여행',
    ],
    description: '높은 채도와 섬세한 입자로 풍경 촬영에 어울립니다.',
  },
  {
    name: 'Fujifilm 400',
    iso: 400,
    type: '컬러 네거티브',
    color: '#648f62',
    tags: [
      '일상', '여행', '스냅사진',
      '자연스러운 색감', '입문자',
    ],
    description: '다양한 일상 촬영 환경에서 활용할 수 있습니다.',
  },
  {
    name: 'Ilford HP5 Plus 400',
    iso: 400,
    type: '흑백 네거티브',
    color: '#a4a4a4',
    tags: [
      '흑백', '다큐멘터리',
      '스냅사진', '빈티지',
    ],
    description: '폭넓은 활용성을 가진 대표적인 흑백 필름입니다.',
  },
  {
    name: 'Kodak Tri-X 400',
    iso: 400,
    type: '흑백 네거티브',
    color: '#777777',
    tags: [
      '흑백', '빈티지',
      '다큐멘터리', '스냅사진',
    ],
    description: '클래식한 입자감과 흑백 대비가 특징입니다.',
  },
  {
    name: 'CineStill 800T',
    iso: 800,
    type: '컬러 네거티브',
    color: '#567f9e',
    tags: [
      '야경', '야간 촬영',
      '영화 같은 색감',
      '영화 같은 사진', '차가운 색감',
    ],
    description: '텅스텐 조명과 도시 야경에 어울리는 필름입니다.',
  },
  {
    name: 'Kodak Ultramax 400',
    iso: 400,
    type: '컬러 네거티브',
    color: '#d49b37',
    tags: [
      '일상', '여행', '선명한 색감',
      '입문자', '스냅사진',
    ],
    description: '다양한 조명에서 일상적으로 사용하기 좋은 필름입니다.',
  },
]

type Answers = Record<string, string[]>
type CustomAnswers = Record<string, string>

const STORAGE_KEY = 'photoshoot-preference-v1'

function readSaved() {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '{}'
    )
  } catch {
    return {}
  }
}

function getBudget(value: string) {
  if (value === '50만 원 이하') return [0, 50]
  if (value === '50~100만 원') return [50, 100]
  if (value === '100~200만 원') return [100, 200]
  if (value === '200~300만 원') return [200, 300]
  if (value === '300만 원 이상') return [300, Infinity]
  return [0, Infinity]
}

function ComparePage({ onMove }: Props) {
  const [answers, setAnswers] = useState<Answers>(
    () => readSaved().answers || {}
  )

  const [custom, setCustom] = useState<CustomAnswers>(
    () => readSaved().custom || {}
  )

  const [result, setResult] = useState(false)

  const completed = questions.filter((question) => {
    const selected = answers[question.id] || []

    if (!selected.length) return false

    if (
      selected.includes('기타') &&
      !custom[question.id]?.trim()
    ) return false

    return true
  }).length

  const progress = completed / questions.length * 100

  function selectOption(question: Question, option: string) {
    setResult(false)

    setAnswers((previous) => {
      const current = previous[question.id] || []

      let next: string[]

      if (current.includes(option)) {
        next = current.filter((item) => item !== option)
      } else if (!question.multiple || option === '상관없음') {
        next = [option]
      } else {
        next = [
          ...current.filter((item) => item !== '상관없음'),
          option,
        ]
      }

      return {
        ...previous,
        [question.id]: next,
      }
    })
  }

  const preferences = questions.flatMap((question) => {
    return (answers[question.id] || []).flatMap((value) => {
      if (value === '기타') {
        return custom[question.id]
          ? [custom[question.id]]
          : []
      }

      return [value]
    })
  })

  const selectedType = answers.type?.[0]
  const selectedBrands = (answers.brand || [])
    .filter((brand) => brand !== '상관없음' && brand !== '기타')

  let [minBudget, maxBudget] = getBudget(
    answers.budget?.[0] || ''
  )

  if (answers.budget?.includes('기타')) {
    const value = custom.budget || ''
    const number = Number(
      value.replace(/[^0-9.]/g, '')
    )

    if (number > 0) {
      minBudget = 0
      maxBudget = value.includes('만원') ||
        value.includes('만 원')
        ? number
        : number >= 10000
          ? number / 10000
          : number
    }
  }

  const scoredCameras = cameras
    .map((camera) => {
      let score = 0

      const matched = camera.tags.filter((tag) =>
        preferences.some((value) =>
          value.includes(tag) || tag.includes(value)
        )
      )

      score += matched.length * 12

      if (selectedType === camera.type) score += 25

      if (selectedBrands.includes(camera.brand)) score += 20

      const budgetMatch =
        camera.price >= minBudget &&
        camera.price <= maxBudget

      if (budgetMatch) score += 15

      return {
        ...camera,
        score,
        matched,
        budgetMatch,
      }
    })
    .sort((a, b) => b.score - a.score)

  const typeFiltered = scoredCameras.filter((camera) =>
    !selectedType ||
    selectedType === '상관없음' ||
    selectedType === '기타' ||
    camera.type === selectedType
  )

  const budgetFiltered = typeFiltered.filter(
    (camera) => camera.budgetMatch
  )

  const recommendedCameras = (
    budgetFiltered.length
      ? budgetFiltered
      : typeFiltered.length
        ? typeFiltered
        : scoredCameras
  ).slice(0, 3)

  const recommendedFilms = films
    .map((film) => ({
      ...film,
      score: film.tags.filter((tag) =>
        preferences.some((value) =>
          value.includes(tag) || tag.includes(value)
        )
      ).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

  function recommendLens(camera: Camera) {
    if (
      preferences.includes('동물') ||
      preferences.includes('스포츠')
    ) {
      return {
        name: camera.teleLens,
        reason: '멀리 있는 피사체를 촬영하기 위한 선택입니다.',
      }
    }

    if (
      preferences.includes('인물') ||
      preferences.includes('음식')
    ) {
      return {
        name: camera.portraitLens,
        reason: '인물과 피사체 중심의 촬영을 고려했습니다.',
      }
    }

    if (
      preferences.includes('풍경') ||
      preferences.includes('건축물')
    ) {
      return {
        name: camera.landscapeLens,
        reason: '넓은 장면을 담기 위한 선택입니다.',
      }
    }

    return {
      name: camera.lens,
      reason: '일상과 여행에서 활용하기 좋은 조합입니다.',
    }
  }

  function saveAndRecommend() {
    if (completed !== questions.length) return

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ answers, custom })
      )
    } catch {
      // 저장이 제한되어도 추천 기능은 실행합니다.
    }

    setResult(true)

    window.setTimeout(() => {
      document
        .getElementById('ps-recommend-results')
        ?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  function reset() {
    setAnswers({})
    setCustom({})
    setResult(false)

    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // 저장소 접근 제한 처리
    }
  }

  return (
    <div className="ps-recommend-page">
      <style>{`
        .ps-recommend-page {
          --gold: #c9a76b;
          --ivory: #f2e9d8;
          --muted: #a59b88;
          color: var(--ivory);
          width: 100%;
          box-sizing: border-box;
          padding-bottom: 50px;
        }

        .ps-recommend-page * {
          box-sizing: border-box;
        }

        .ps-rec-hero {
          background: linear-gradient(
            120deg, #292318, #191711
          );
          border: 1px solid #453c2c;
          border-radius: 14px;
          padding: 36px;
          margin-bottom: 24px;
        }

        .ps-rec-eyebrow {
          color: var(--gold);
          font-size: 11px;
          letter-spacing: 3px;
          margin-bottom: 12px;
        }

        .ps-rec-hero h1 {
          font-size: clamp(25px, 3vw, 38px);
          font-weight: 500;
          margin: 10px 0 15px;
          color: var(--ivory);
        }

        .ps-rec-hero p {
          color: var(--muted);
          line-height: 1.8;
          margin: 0;
        }

        .ps-rec-progress {
          padding: 20px 24px;
          background: #1b1812;
          border: 1px solid #40382b;
          border-radius: 12px;
          margin-bottom: 24px;
        }

        .ps-rec-progress-label {
          display: flex;
          justify-content: space-between;
          color: var(--gold);
          font-size: 13px;
          margin-bottom: 12px;
        }

        .ps-rec-progress-track {
          height: 6px;
          border-radius: 10px;
          background: #383125;
          overflow: hidden;
        }

        .ps-rec-progress-fill {
          height: 100%;
          background: linear-gradient(
            90deg, #8d7041, #e3c58c
          );
          transition: width .3s;
          border-radius: 10px;
        }

        .ps-rec-question-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .ps-rec-question {
          padding: 25px;
          border: 1px solid #3e372a;
          background: #1b1812;
          border-radius: 12px;
          min-width: 0;
        }

        .ps-rec-number {
          color: var(--gold);
          font-size: 11px;
          letter-spacing: 2px;
        }

        .ps-rec-question h2 {
          font-size: 20px;
          font-weight: 500;
          margin: 15px 0 8px;
          color: var(--ivory);
        }

        .ps-rec-question p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .ps-rec-options {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .ps-rec-option {
          border: 1px solid #484033;
          border-radius: 7px;
          padding: 11px 15px;
          background: #242019;
          color: #c6bcaa;
          font-size: 13px;
          cursor: pointer;
          transition: .2s;
        }

        .ps-rec-option:hover {
          border-color: var(--gold);
          color: var(--ivory);
        }

        .ps-rec-option.selected {
          border-color: #c9a76b;
          background: linear-gradient(
            135deg, #604d2e, #3c3020
          );
          color: #f5dba7;
        }

        .ps-rec-custom {
          width: 100%;
          padding: 13px 15px;
          border: 1px solid #8e7347;
          background: #12110e;
          color: var(--ivory);
          border-radius: 7px;
          outline: none;
          margin-top: 15px;
          font-size: 14px;
        }

        .ps-rec-custom:focus {
          border-color: #e2c48d;
        }

        .ps-rec-actions {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 30px;
        }

        .ps-rec-primary {
          padding: 15px 32px;
          border: 1px solid #d9ba82;
          border-radius: 8px;
          background: linear-gradient(
            120deg, #b18c50, #dfc18b
          );
          color: #1b160d;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .ps-rec-primary:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        .ps-rec-secondary {
          padding: 13px 22px;
          border: 1px solid #5a4c35;
          border-radius: 8px;
          color: var(--gold);
          background: #242019;
          cursor: pointer;
        }

        .ps-rec-hint {
          text-align: center;
          font-size: 12px;
          color: var(--muted);
          margin-top: 12px;
        }

        .ps-rec-results {
          margin-top: 50px;
          scroll-margin-top: 30px;
        }

        .ps-rec-summary {
          border: 1px solid #665331;
          background: #231e15;
          border-radius: 12px;
          padding: 25px;
          margin-bottom: 25px;
        }

        .ps-rec-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 14px;
        }

        .ps-rec-tag {
          font-size: 11px;
          padding: 6px 10px;
          border-radius: 5px;
          background: #3b3020;
          color: #dec18b;
        }

        .ps-rec-result-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin: 30px 0 15px;
          flex-wrap: wrap;
        }

        .ps-rec-result-heading h2 {
          font-size: 23px;
          font-weight: 500;
          margin: 0;
          color: var(--ivory);
        }

        .ps-rec-result-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .ps-rec-card {
          border: 1px solid #49402f;
          background: #1c1913;
          border-radius: 12px;
          padding: 23px;
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .ps-rec-card h3 {
          color: var(--ivory);
          font-size: 21px;
          line-height: 1.4;
          margin: 16px 0 8px;
        }

        .ps-rec-card p {
          font-size: 13px;
          color: var(--muted);
          line-height: 1.8;
        }

        .ps-rec-rank {
          color: var(--gold);
          font-size: 11px;
          letter-spacing: 2px;
        }

        .ps-rec-spec {
          padding: 13px 0;
          border-bottom: 1px solid #383125;
          display: flex;
          justify-content: space-between;
          gap: 12px;
          font-size: 13px;
          color: #d2c7b5;
        }

        .ps-rec-spec span:first-child {
          color: var(--muted);
        }

        .ps-rec-lens {
          margin-top: 20px;
          padding: 15px;
          background: #282116;
          border: 1px solid #4a3d29;
          border-radius: 8px;
        }

        .ps-rec-lens strong {
          display: block;
          color: #e4c68d;
          font-size: 15px;
          line-height: 1.5;
          margin-top: 8px;
        }

        .ps-rec-film-art {
          height: 140px;
          border-radius: 8px;
          background: #12110e;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 20px;
        }

        .ps-rec-film-roll {
          width: 70px;
          height: 105px;
          border-radius: 8px;
          border-top: 10px solid #3b3933;
          border-bottom: 10px solid #3b3933;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          color: #17130e;
          font-weight: bold;
          box-shadow: 8px 8px 20px #0007;
        }

        .ps-rec-notice {
          margin-top: 25px;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.8;
          padding: 18px;
          border: 1px solid #40382a;
          border-radius: 8px;
        }

        @media (max-width: 1000px) {
          .ps-rec-result-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .ps-rec-question-grid,
          .ps-rec-result-grid {
            grid-template-columns: 1fr;
          }

          .ps-rec-hero {
            padding: 24px;
          }

          .ps-rec-question {
            padding: 18px;
          }

          .ps-rec-option {
            padding: 10px 12px;
          }
        }
      `}</style>

      <section className="ps-rec-hero">
        <div className="ps-rec-eyebrow">
          PERSONAL CAMERA CURATION
        </div>

        <h1>당신의 취향을 담는 카메라.</h1>

        <p>
          어떤 순간을 기록하고 싶으신가요?
          <br />
          당신의 촬영 스타일과 색감, 예산에 어울리는
          카메라와 렌즈, 필름을 찾아드립니다.
        </p>
      </section>

      <div className="ps-rec-progress">
        <div className="ps-rec-progress-label">
          <span>나의 촬영 취향 분석</span>
          <span>
            {completed} / {questions.length}
          </span>
        </div>

        <div className="ps-rec-progress-track">
          <div
            className="ps-rec-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="ps-rec-question-grid">
        {questions.map((question, index) => (
          <section
            className="ps-rec-question"
            key={question.id}
          >
            <div className="ps-rec-number">
              QUESTION {String(index + 1).padStart(2, '0')}
              {' · '}
              {question.multiple ? '복수 선택' : '단일 선택'}
            </div>

            <h2>{question.title}</h2>

            <p>{question.description}</p>

            <div className="ps-rec-options">
              {question.options.map((option) => {
                const selected = (
                  answers[question.id] || []
                ).includes(option)

                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    className={
                      selected
                        ? 'ps-rec-option selected'
                        : 'ps-rec-option'
                    }
                    onClick={() =>
                      selectOption(question, option)
                    }
                  >
                    {selected ? '✓ ' : ''}
                    {option}
                  </button>
                )
              })}
            </div>

            {(answers[question.id] || []).includes('기타') && (
              <input
                className="ps-rec-custom"
                placeholder={
                  question.id === 'budget'
                    ? '예: 150만 원'
                    : '원하는 내용을 직접 입력하세요.'
                }
                value={custom[question.id] || ''}
                onChange={(event) => {
                  setResult(false)

                  setCustom((previous) => ({
                    ...previous,
                    [question.id]: event.target.value,
                  }))
                }}
              />
            )}
          </section>
        ))}
      </div>

      <div className="ps-rec-actions">
        <button
          className="ps-rec-secondary"
          onClick={reset}
        >
          선택 초기화
        </button>

        <button
          className="ps-rec-primary"
          disabled={completed !== questions.length}
          onClick={saveAndRecommend}
        >
          나에게 맞는 장비 추천받기
        </button>
      </div>

      <div className="ps-rec-hint">
        {completed === questions.length
          ? '모든 취향 선택이 완료되었습니다.'
          : '모든 카테고리를 선택하면 추천받을 수 있습니다.'}
      </div>

      {result && (
        <section
          className="ps-rec-results"
          id="ps-recommend-results"
        >
          <div className="ps-rec-summary">
            <div className="ps-rec-eyebrow">
              YOUR PHOTOGRAPHY PROFILE
            </div>

            <h2>당신의 촬영 취향 분석 결과</h2>

            <div className="ps-rec-tags">
              {preferences.map((value, index) => (
                <span
                  key={`${value}-${index}`}
                  className="ps-rec-tag"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>

          <div className="ps-rec-result-heading">
            <h2>01. 맞춤 카메라 추천</h2>

            {onMove && (
              <button
                className="ps-rec-secondary"
                onClick={() => onMove('camera' as MenuId)}
              >
                카메라 더 보기
              </button>
            )}
          </div>

          {!budgetFiltered.length && (
            <p className="ps-rec-hint">
              설정한 예산에 맞는 등록 모델이 없어
              가까운 대안을 표시합니다.
            </p>
          )}

          <div className="ps-rec-result-grid">
            {recommendedCameras.map((camera, index) => {
              const lens = recommendLens(camera)

              return (
                <article
                  className="ps-rec-card"
                  key={camera.name}
                >
                  <div className="ps-rec-rank">
                    RECOMMENDATION 0{index + 1}
                  </div>

                  <h3>{camera.name}</h3>

                  <p>{camera.description}</p>

                  <div className="ps-rec-spec">
                    <span>브랜드</span>
                    <strong>{camera.brand}</strong>
                  </div>

                  <div className="ps-rec-spec">
                    <span>카메라 종류</span>
                    <strong>{camera.type}</strong>
                  </div>

                  <div className="ps-rec-spec">
                    <span>센서 / 포맷</span>
                    <strong>{camera.sensor}</strong>
                  </div>

                  <div className="ps-rec-spec">
                    <span>참고 가격</span>
                    <strong>약 {camera.price}만 원</strong>
                  </div>

                  <div className="ps-rec-spec">
                    <span>예산 조건</span>
                    <strong
                      style={{
                        color: camera.budgetMatch
                          ? '#b9c79d'
                          : '#d7a26f',
                      }}
                    >
                      {camera.budgetMatch
                        ? '조건 충족'
                        : '설정 범위 외'}
                    </strong>
                  </div>

                  <div className="ps-rec-tags">
                    {camera.matched.map((tag) => (
                      <span
                        className="ps-rec-tag"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="ps-rec-lens">
                    <div className="ps-rec-rank">
                      MATCHING LENS
                    </div>

                    <strong>{lens.name}</strong>

                    <p>{lens.reason}</p>
                  </div>

                  <button
                    className="ps-rec-secondary"
                    style={{
                      width: '100%',
                      marginTop: 18,
                    }}
                    onClick={() =>
                      window.open(
                        `https://www.google.com/search?q=${encodeURIComponent(
                          camera.name + ' specifications'
                        )}`,
                        '_blank',
                        'noopener,noreferrer'
                      )
                    }
                  >
                    카메라 상세 정보 검색
                  </button>
                </article>
              )
            })}
          </div>

          <div className="ps-rec-result-heading">
            <h2>02. 맞춤 렌즈 추천</h2>

            {onMove && (
              <button
                className="ps-rec-secondary"
                onClick={() => onMove('lens' as MenuId)}
              >
                렌즈 더 보기
              </button>
            )}
          </div>

          <div className="ps-rec-result-grid">
            {recommendedCameras.map((camera) => {
              const lens = recommendLens(camera)

              return (
                <article
                  className="ps-rec-card"
                  key={camera.name}
                >
                  <div className="ps-rec-rank">
                    LENS SELECTION
                  </div>

                  <h3>{lens.name}</h3>

                  <p>{lens.reason}</p>

                  <div className="ps-rec-spec">
                    <span>대상 카메라</span>
                    <strong>{camera.name}</strong>
                  </div>

                  <button
                    className="ps-rec-secondary"
                    style={{
                      width: '100%',
                      marginTop: 18,
                    }}
                    onClick={() =>
                      window.open(
                        `https://www.google.com/search?q=${encodeURIComponent(
                          lens.name + ' lens'
                        )}`,
                        '_blank',
                        'noopener,noreferrer'
                      )
                    }
                  >
                    렌즈 상세 정보 검색
                  </button>
                </article>
              )
            })}
          </div>

          <div className="ps-rec-result-heading">
            <h2>03. 취향에 맞는 필름 추천</h2>

            {onMove && (
              <button
                className="ps-rec-secondary"
                onClick={() => onMove('film' as MenuId)}
              >
                필름 더 보기
              </button>
            )}
          </div>

          <div className="ps-rec-result-grid">
            {recommendedFilms.map((film, index) => (
              <article
                className="ps-rec-card"
                key={film.name}
              >
                <div className="ps-rec-film-art">
                  <div
                    className="ps-rec-film-roll"
                    style={{ background: film.color }}
                  >
                    <span style={{ fontSize: 11 }}>
                      35mm
                    </span>

                    <span style={{ fontSize: 25 }}>
                      {film.iso}
                    </span>

                    <span style={{ fontSize: 10 }}>
                      FILM
                    </span>
                  </div>
                </div>

                <div className="ps-rec-rank">
                  FILM SELECTION 0{index + 1}
                </div>

                <h3>{film.name}</h3>

                <p>{film.description}</p>

                <div className="ps-rec-spec">
                  <span>필름 종류</span>
                  <strong>{film.type}</strong>
                </div>

                <div className="ps-rec-spec">
                  <span>감도</span>
                  <strong>ISO {film.iso}</strong>
                </div>

                <div className="ps-rec-tags">
                  {film.tags.map((tag) => (
                    <span
                      className="ps-rec-tag"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  className="ps-rec-secondary"
                  style={{
                    width: '100%',
                    marginTop: 18,
                  }}
                  onClick={() =>
                    window.open(
                      `https://www.google.com/search?q=${encodeURIComponent(
                        film.name + ' sample photos'
                      )}`,
                      '_blank',
                      'noopener,noreferrer'
                    )
                  }
                >
                  필름 색감 사진 검색
                </button>
              </article>
            ))}
          </div>

          <div className="ps-rec-notice">
            추천 결과는 등록된 장비 데이터와 선택한
            취향을 비교하여 계산됩니다.
            표시된 가격은 실시간 판매가가 아닌 참고용
            추정 가격이며 중고 제품은 상태에 따라
            가격이 달라질 수 있습니다.
            렌즈 가격은 본체 예산에 포함되지 않습니다.
            필름은 호환되는 필름카메라에서 사용하며,
            디지털카메라 사용자에게는 색감 참고용으로
            제공됩니다.
          </div>

          <div className="ps-rec-actions">
            <button
              className="ps-rec-secondary"
              onClick={reset}
            >
              새로운 취향 분석하기
            </button>
          </div>
        </section>
      )}
    </div>
  )
}

export default ComparePage

