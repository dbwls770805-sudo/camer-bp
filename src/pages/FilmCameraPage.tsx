
import { useEffect, useState } from 'react'

type Camera = {
  brand: string
  name: string
  format: string[]
  type: string
  focus: string
}

type Film = {
  name: string
  format: string[]
  iso: number
  type: string
  process: string
  description: string
}

type WikiInfo = {
  image: string
  description: string
  url: string
  imageSource: string
}

const brands = [
  ['Canon', '캐논'],
  ['Nikon', '니콘'],
  ['Minolta', '미놀타'],
  ['Olympus', '올림푸스'],
  ['Pentax', '펜탁스'],
  ['Leica', '라이카'],
  ['Contax', '콘탁스'],
  ['Fujifilm', '후지필름'],
  ['Kodak', '코닥'],
  ['Yashica', '야시카'],
  ['Ricoh', '리코'],
  ['Konica', '코니카'],
  ['Hasselblad', '핫셀블라드'],
  ['Mamiya', '마미야'],
  ['Rollei', '롤라이'],
  ['Bronica', '브로니카'],
  ['Polaroid', '폴라로이드'],
  ['Lomography', '로모그래피'],
  ['Voigtländer', '보이그랜더'],
  ['Holga', '홀가'],
  ['Agfa', '아그파'],
  ['Kiev', '키예프'],
  ['Zenit', '제니트'],
  ['Cosina', '코시나'],
]

const websites: Record<string, string> = {
  Canon: 'https://global.canon/en/c-museum/',
  Nikon: 'https://www.nikon.com/',
  Leica: 'https://leica-camera.com/',
  Fujifilm: 'https://www.fujifilm.com/',
  Kodak: 'https://www.kodak.com/',
  Pentax: 'https://www.ricoh-imaging.co.jp/',
  Hasselblad: 'https://www.hasselblad.com/',
  Polaroid: 'https://www.polaroid.com/',
  Lomography: 'https://www.lomography.com/',
}

function makeCameras(
  brand: string,
  names: string,
  format: string,
  type: string,
  focus: string
): Camera[] {
  return names.split('|').map(name => ({
    brand,
    name,
    format: format.split('|'),
    type,
    focus,
  }))
}

const cameras: Camera[] = [
  ...makeCameras(
    'Canon',
    'AE-1|AE-1 Program|A-1|AV-1|AT-1|AL-1|F-1|New F-1|FTb|FT QL|T50|T60|T70|T90',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Canon',
    'EOS-1|EOS-1N|EOS-1V|EOS 3|EOS 5|EOS 30|EOS 33|EOS 50|EOS 100|EOS 300|EOS 300V|EOS 500|EOS 650|EOS 620|EOS 10',
    '35mm',
    'SLR',
    'AF'
  ),
  ...makeCameras(
    'Canon',
    'Canonet QL17 GIII|Canonet QL19|Canonet 28|P|7|7s',
    '35mm',
    '레인지파인더',
    'MF'
  ),
  ...makeCameras(
    'Canon',
    'Sure Shot|Autoboy 2|Autoboy Luna|Autoboy S|Sure Shot Supreme|Prima Mini',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Nikon',
    'F|F2|F3|FM|FM2|FM3A|FE|FE2|FA|EM|FG|FG-20|Nikkormat FT2|Nikkormat FT3',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Nikon',
    'F4|F5|F6|F100|F90|F90X|F80|F75|F65|F60|F50|F70|F801',
    '35mm',
    'SLR',
    'AF'
  ),
  ...makeCameras(
    'Nikon',
    '35Ti|28Ti|L35AF|L35AF2|L35AD|Lite Touch Zoom 70W',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Minolta',
    'X-700|X-500|X-300|XG-M|XG-1|XG-7|XD-7|XD-11|SRT 101|SRT 102|SRT 201|SRT 303',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Minolta',
    'Maxxum 7000|Maxxum 9000|Dynax 5|Dynax 7|Dynax 9|Dynax 600si',
    '35mm',
    'SLR',
    'AF'
  ),
  ...makeCameras(
    'Minolta',
    'TC-1|Hi-Matic AF2|AF-C|Riva Zoom 70',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Minolta',
    '110 Zoom SLR|110 Zoom SLR Mark II',
    '110',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Olympus',
    'OM-1|OM-1N|OM-2|OM-2N|OM-3|OM-3Ti|OM-4|OM-4Ti|OM-10|OM-20|OM-30|OM-40',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Olympus',
    'Mju I|Mju II|Mju Zoom 105|Mju Zoom 115|Mju Zoom 140|AF-1|AF-10|AF-10 Super',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Olympus',
    'Pen F|Pen FT|Pen FV',
    '35mm',
    '하프프레임 SLR',
    'MF'
  ),
  ...makeCameras(
    'Olympus',
    'Pen EE|Pen EE-2|Pen EE-3',
    '35mm',
    '하프프레임',
    '고정 초점'
  ),
  ...makeCameras(
    'Olympus',
    'XA|35 RC|35 SP',
    '35mm',
    '레인지파인더',
    'MF'
  ),
  ...makeCameras(
    'Pentax',
    'K1000|K2|KM|KX|MX|ME|ME Super|LX|Super A|Program A|Spotmatic|Spotmatic F',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Pentax',
    'MZ-3|MZ-5|MZ-6|MZ-S|Z-1|Z-1P',
    '35mm',
    'SLR',
    'AF'
  ),
  ...makeCameras(
    'Pentax',
    '17',
    '35mm',
    '하프프레임',
    '존 포커스'
  ),
  ...makeCameras(
    'Pentax',
    '67|67 II|645',
    '120',
    '중형 SLR',
    'MF'
  ),
  ...makeCameras(
    'Pentax',
    '645N|645N II',
    '120',
    '중형 SLR',
    'AF'
  ),
  ...makeCameras(
    'Pentax',
    'Auto 110|Auto 110 Super',
    '110',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Leica',
    'M1|M2|M3|M4|M4-2|M4-P|M5|M6|M7|MP|M-A|CL|IIIf|IIIg',
    '35mm',
    '레인지파인더',
    'MF'
  ),
  ...makeCameras(
    'Leica',
    'R3|R4|R5|R6|R6.2|R7|R8|R9|Leicaflex SL|Leicaflex SL2',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Leica',
    'Minilux|CM|C1|C2|C3',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Leica',
    'Sofort|Sofort 2',
    'Instax Mini',
    '즉석카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Contax',
    'RTS|RTS II|RTS III|139 Quartz|137 MA|159 MM|167 MT|S2|RX|AX|Aria|ST',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Contax',
    'G1|G2',
    '35mm',
    '레인지파인더 계열',
    'AF'
  ),
  ...makeCameras(
    'Contax',
    'T2|T3|TVS|TVS II|TVS III',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Fujifilm',
    'ST605|ST701|ST801|ST901|AX-1|AX-3|AX-5',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Fujifilm',
    'Klasse|Klasse W|Klasse S|Tiara|Tiara II|Natura Classica|Natura S',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Fujifilm',
    'GW690|GW690 II|GW690 III|GS645|GS645S|GS645W|G690|GF670',
    '120',
    '중형카메라',
    'MF'
  ),
  ...makeCameras(
    'Fujifilm',
    'GA645|GA645i|GA645Zi',
    '120',
    '중형카메라',
    'AF'
  ),
  ...makeCameras(
    'Fujifilm',
    'Instax Mini 7S|Instax Mini 8|Instax Mini 9|Instax Mini 11|Instax Mini 12|Instax Mini 40|Instax Mini 90|Instax Mini 99',
    'Instax Mini',
    '즉석카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Fujifilm',
    'Instax Square SQ1|Instax Square SQ6|Instax Square SQ40',
    'Instax Square',
    '즉석카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Fujifilm',
    'Instax Wide 100|Instax Wide 200|Instax Wide 210|Instax Wide 300|Instax Wide 400',
    'Instax Wide',
    '즉석카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Kodak',
    'M35|M38|Ultra F9|Ektar H35|Ektar H35N|Retina IIa|Retina IIIc|Retinette',
    '35mm',
    '필름카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Kodak',
    'Pocket Instamatic 20|Pocket Instamatic 40|Pocket Instamatic 60',
    '110',
    '포켓카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Kodak',
    'Instamatic 100|Instamatic 104|Instamatic 500',
    '126',
    '카트리지 카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Yashica',
    'FX-3|FX-3 Super 2000|FX-7|FX-D|FR|FR I|FR II',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Yashica',
    'Electro 35|Electro 35 GSN|Electro 35 GTN|Minister D',
    '35mm',
    '레인지파인더',
    'MF'
  ),
  ...makeCameras(
    'Yashica',
    'T3|T4|T5|T4 Super',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Yashica',
    'Mat-124|Mat-124G|Yashica A|Yashica D',
    '120',
    'TLR',
    'MF'
  ),
  ...makeCameras(
    'Ricoh',
    'GR1|GR1s|GR1v|GR21|R1|R1s|FF-3 AF|FF-9',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Ricoh',
    'XR-1|XR-2|XR-7|XR-10|KR-5|KR-10',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Konica',
    'Hexar AF|Big Mini BM-201|Big Mini BM-301|Big Mini F',
    '35mm',
    '컴팩트',
    'AF'
  ),
  ...makeCameras(
    'Konica',
    'Hexar RF|Auto S2|Auto S3',
    '35mm',
    '레인지파인더',
    'MF'
  ),
  ...makeCameras(
    'Konica',
    'Autoreflex T|Autoreflex T3|Autoreflex TC|Autoreflex T4|FS-1|FT-1',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Hasselblad',
    '500C|500C/M|501C|501CM|503CX|503CW|555ELD|2000FC|203FE|205FCC',
    '120',
    '중형 SLR',
    'MF'
  ),
  ...makeCameras(
    'Hasselblad',
    'XPan|XPan II',
    '35mm',
    '파노라마 레인지파인더',
    'MF'
  ),
  ...makeCameras(
    'Mamiya',
    'RB67|RB67 Pro S|RB67 Pro SD|RZ67|RZ67 Pro II|M645|645 1000S|645 Super|645 Pro|645 Pro TL',
    '120',
    '중형 SLR',
    'MF'
  ),
  ...makeCameras(
    'Mamiya',
    '6|7|7 II',
    '120',
    '중형 레인지파인더',
    'MF'
  ),
  ...makeCameras(
    'Mamiya',
    'C220|C330|C330f|C330s',
    '120',
    'TLR',
    'MF'
  ),
  ...makeCameras(
    'Rollei',
    'Rolleiflex 2.8F|Rolleiflex 3.5F|Rolleiflex 2.8GX|Rolleicord V|Rolleicord Vb',
    '120',
    'TLR',
    'MF'
  ),
  ...makeCameras(
    'Rollei',
    '35|35 S|35 T|35 SE|35 TE',
    '35mm',
    '컴팩트',
    '존 포커스'
  ),
  ...makeCameras(
    'Bronica',
    'ETR|ETRS|ETRSi|SQ|SQ-A|SQ-Ai|GS-1|S2|S2A',
    '120',
    '중형 SLR',
    'MF'
  ),
  ...makeCameras(
    'Polaroid',
    'SX-70|SX-70 Model 2|SX-70 Sonar',
    'SX-70',
    '즉석카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Polaroid',
    'Sun 600|Sun 660|OneStep 600|Impulse AF|SLR 680|SLR 690',
    'Polaroid 600',
    '즉석카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Polaroid',
    'Now|Now+|OneStep 2|OneStep+',
    'i-Type|Polaroid 600',
    '즉석카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Polaroid',
    'I-2',
    'i-Type|Polaroid 600|SX-70',
    '즉석카메라',
    'AF'
  ),
  ...makeCameras(
    'Polaroid',
    'Go|Go Generation 2',
    'Polaroid Go',
    '즉석카메라',
    '고정 초점'
  ),
  ...makeCameras(
    'Lomography',
    'LC-A|LC-A+|LC-Wide|Sprocket Rocket|Diana Mini|Simple Use|La Sardina|LomoApparat',
    '35mm',
    '필름카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Lomography',
    'Diana F+|Lubitel 166+|LC-A 120',
    '120',
    '중형카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Lomography',
    'Lomomatic 110|Diana Baby 110|Fisheye Baby 110',
    '110',
    '포켓카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Lomography',
    'Lomo Instant|Lomo Instant Automat|Lomo Instant Automat Glass',
    'Instax Mini',
    '즉석카메라',
    '모델별 상이'
  ),
  ...makeCameras(
    'Lomography',
    'Lomo Instant Wide',
    'Instax Wide',
    '즉석카메라',
    '존 포커스'
  ),
  ...makeCameras(
    'Voigtländer',
    'Bessa R|Bessa R2|Bessa R2A|Bessa R2M|Bessa R3A|Bessa R3M|Bessa R4A|Bessa R4M',
    '35mm',
    '레인지파인더',
    'MF'
  ),
  ...makeCameras(
    'Holga',
    '120N|120FN|120GN|120GCFN',
    '120',
    '중형카메라',
    '존 포커스'
  ),
  ...makeCameras(
    'Holga',
    '135|135BC',
    '35mm',
    '컴팩트',
    '존 포커스'
  ),
  ...makeCameras(
    'Agfa',
    'Optima 1035|Optima 1535|Silette|Super Silette',
    '35mm',
    '컴팩트',
    '모델별 상이'
  ),
  ...makeCameras(
    'Agfa',
    'Isolette I|Isolette II|Isolette III|Super Isolette',
    '120',
    '중형카메라',
    'MF'
  ),
  ...makeCameras(
    'Kiev',
    'Kiev 4|Kiev 4A|Kiev 4M',
    '35mm',
    '레인지파인더',
    'MF'
  ),
  ...makeCameras(
    'Kiev',
    'Kiev 60|Kiev 88',
    '120',
    '중형 SLR',
    'MF'
  ),
  ...makeCameras(
    'Zenit',
    'Zenit E|Zenit EM|Zenit TTL|Zenit 11|Zenit 12XP|Zenit 122',
    '35mm',
    'SLR',
    'MF'
  ),
  ...makeCameras(
    'Cosina',
    'CT-1|CT-1A|CT-1 Super|CT-10|C1|C2|C3',
    '35mm',
    'SLR',
    'MF'
  ),
]

const films: Film[] = [
  {
    name: 'Kodak Gold 200',
    format: ['35mm', '120'],
    iso: 200,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '따뜻한 색감과 자연스러운 일상 사진. 맑은 날과 여행 촬영에 적합합니다.',
  },
  {
    name: 'Kodak ColorPlus 200',
    format: ['35mm'],
    iso: 200,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '클래식한 색감의 일상용 컬러 필름입니다.',
  },
  {
    name: 'Kodak UltraMax 400',
    format: ['35mm'],
    iso: 400,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '다양한 조명 환경과 여행, 스냅 촬영에 활용하기 좋습니다.',
  },
  {
    name: 'Kodak Portra 160',
    format: ['35mm', '120'],
    iso: 160,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '섬세한 입자와 부드러운 색조의 인물 촬영용 필름입니다.',
  },
  {
    name: 'Kodak Portra 400',
    format: ['35mm', '120'],
    iso: 400,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '자연스러운 피부색과 폭넓은 촬영 활용성이 특징입니다.',
  },
  {
    name: 'Kodak Portra 800',
    format: ['35mm', '120'],
    iso: 800,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '빛이 부족한 실내와 저녁 촬영에 활용할 수 있습니다.',
  },
  {
    name: 'Kodak Ektar 100',
    format: ['35mm', '120'],
    iso: 100,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '높은 채도와 미세한 입자로 풍경 촬영에 적합합니다.',
  },
  {
    name: 'Kodak Pro Image 100',
    format: ['35mm'],
    iso: 100,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '밝은 야외와 일상 인물 촬영에 활용할 수 있습니다.',
  },
  {
    name: 'Kodak Tri-X 400',
    format: ['35mm', '120'],
    iso: 400,
    type: '흑백',
    process: '흑백 현상',
    description: '전통적인 입자감과 흑백 대비가 특징입니다.',
  },
  {
    name: 'Kodak T-Max 100',
    format: ['35mm', '120'],
    iso: 100,
    type: '흑백',
    process: '흑백 현상',
    description: '섬세한 디테일을 표현하는 저감도 흑백 필름입니다.',
  },
  {
    name: 'Kodak T-Max 400',
    format: ['35mm', '120'],
    iso: 400,
    type: '흑백',
    process: '흑백 현상',
    description: '다양한 환경에서 사용할 수 있는 흑백 필름입니다.',
  },
  {
    name: 'Kodak Ektachrome E100',
    format: ['35mm', '120'],
    iso: 100,
    type: '슬라이드',
    process: 'E-6',
    description: '선명한 색상과 투명한 양화 이미지를 얻을 수 있습니다.',
  },
  {
    name: 'Fujifilm 200',
    format: ['35mm'],
    iso: 200,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '일상과 야외 촬영에 활용할 수 있는 컬러 필름입니다.',
  },
  {
    name: 'Fujifilm 400',
    format: ['35mm'],
    iso: 400,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '다양한 조명 조건에서 활용할 수 있습니다.',
  },
  {
    name: 'Fujifilm Provia 100F',
    format: ['35mm', '120'],
    iso: 100,
    type: '슬라이드',
    process: 'E-6',
    description: '균형 잡힌 색조와 세밀한 표현이 특징입니다.',
  },
  {
    name: 'Fujifilm Velvia 50',
    format: ['35mm', '120'],
    iso: 50,
    type: '슬라이드',
    process: 'E-6',
    description: '높은 채도와 강한 색 표현으로 풍경 촬영에 활용됩니다.',
  },
  {
    name: 'Fujifilm Neopan Acros II',
    format: ['35mm', '120'],
    iso: 100,
    type: '흑백',
    process: '흑백 현상',
    description: '미세한 입자와 부드러운 계조가 특징입니다.',
  },
  {
    name: 'Ilford HP5 Plus 400',
    format: ['35mm', '120'],
    iso: 400,
    type: '흑백',
    process: '흑백 현상',
    description: '거리 사진과 일상에 활용하기 좋은 흑백 필름입니다.',
  },
  {
    name: 'Ilford FP4 Plus 125',
    format: ['35mm', '120'],
    iso: 125,
    type: '흑백',
    process: '흑백 현상',
    description: '밝은 환경에서 섬세한 흑백 사진을 표현합니다.',
  },
  {
    name: 'Ilford Delta 100',
    format: ['35mm', '120'],
    iso: 100,
    type: '흑백',
    process: '흑백 현상',
    description: '미세한 입자와 선명한 디테일이 특징입니다.',
  },
  {
    name: 'Ilford Delta 400',
    format: ['35mm', '120'],
    iso: 400,
    type: '흑백',
    process: '흑백 현상',
    description: '감도와 입자감의 균형을 갖춘 흑백 필름입니다.',
  },
  {
    name: 'Ilford Delta 3200',
    format: ['35mm', '120'],
    iso: 3200,
    type: '흑백',
    process: '흑백 현상',
    description: 'EI 3200 촬영에 활용되는 고감도 흑백 필름입니다. 실제 ISO 감도는 1000입니다.',
  },
  {
    name: 'Ilford XP2 Super 400',
    format: ['35mm', '120'],
    iso: 400,
    type: '흑백',
    process: 'C-41',
    description: '일반 컬러 네거티브 현상 방식으로 처리하는 흑백 필름입니다.',
  },
  {
    name: 'Ilford Pan F Plus 50',
    format: ['35mm', '120'],
    iso: 50,
    type: '흑백',
    process: '흑백 현상',
    description: '충분한 빛에서 높은 해상력을 표현합니다.',
  },
  {
    name: 'Kentmere Pan 100',
    format: ['35mm', '120'],
    iso: 100,
    type: '흑백',
    process: '흑백 현상',
    description: '밝은 야외 촬영에 활용할 수 있는 흑백 필름입니다.',
  },
  {
    name: 'Kentmere Pan 400',
    format: ['35mm', '120'],
    iso: 400,
    type: '흑백',
    process: '흑백 현상',
    description: '일상적인 흑백 촬영과 필름 연습에 적합합니다.',
  },
  {
    name: 'CineStill 50D',
    format: ['35mm', '120'],
    iso: 50,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '밝은 주간 환경에서 영화 같은 색 표현을 활용할 수 있습니다.',
  },
  {
    name: 'CineStill 400D',
    format: ['35mm', '120'],
    iso: 400,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '다양한 주간 촬영 환경에 활용할 수 있습니다.',
  },
  {
    name: 'CineStill 800T',
    format: ['35mm', '120'],
    iso: 800,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '텅스텐 조명과 야간 도시 사진에 활용되는 필름입니다.',
  },
  {
    name: 'Lomography Color Negative 100',
    format: ['35mm', '120'],
    iso: 100,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '밝은 야외에서 풍부한 색상을 표현합니다.',
  },
  {
    name: 'Lomography Color Negative 400',
    format: ['35mm', '120'],
    iso: 400,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '일상과 여행 촬영에 활용할 수 있습니다.',
  },
  {
    name: 'Lomography Color Negative 800',
    format: ['35mm', '120'],
    iso: 800,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '실내와 저녁처럼 빛이 부족한 환경에 활용합니다.',
  },
  {
    name: 'Lomography LomoChrome Purple',
    format: ['35mm', '120', '110'],
    iso: 400,
    type: '특수 컬러',
    process: 'C-41',
    description: '녹색 계열을 보라색으로 표현하는 창작용 필름입니다. EI 100~400 범위로 활용됩니다.',
  },
  {
    name: 'Lomography LomoChrome Metropolis',
    format: ['35mm', '120', '110'],
    iso: 400,
    type: '특수 컬러',
    process: 'C-41',
    description: '낮은 채도와 독특한 색 표현이 특징입니다. EI 100~400 범위로 활용됩니다.',
  },
  {
    name: 'Lomography Tiger 200',
    format: ['110'],
    iso: 200,
    type: '컬러 네거티브',
    process: 'C-41',
    description: '110 포켓카메라 전용 컬러 필름입니다.',
  },
  {
    name: 'Lomography Orca 100',
    format: ['110'],
    iso: 100,
    type: '흑백',
    process: '흑백 현상',
    description: '110 포켓카메라 전용 흑백 필름입니다.',
  },
  {
    name: 'Fomapan 100 Classic',
    format: ['35mm', '120'],
    iso: 100,
    type: '흑백',
    process: '흑백 현상',
    description: '전통적인 흑백 표현에 적합합니다.',
  },
  {
    name: 'Fomapan 200 Creative',
    format: ['35mm', '120'],
    iso: 200,
    type: '흑백',
    process: '흑백 현상',
    description: '다양한 야외 촬영에 활용할 수 있습니다.',
  },
  {
    name: 'Fomapan 400 Action',
    format: ['35mm', '120'],
    iso: 400,
    type: '흑백',
    process: '흑백 현상',
    description: '거리 사진과 일상적인 흑백 촬영에 적합합니다.',
  },
  {
    name: 'Fujifilm Instax Mini Color',
    format: ['Instax Mini'],
    iso: 800,
    type: '즉석 컬러',
    process: '자동 현상',
    description: 'Instax Mini 규격 전용 컬러 즉석필름입니다.',
  },
  {
    name: 'Fujifilm Instax Mini Monochrome',
    format: ['Instax Mini'],
    iso: 800,
    type: '즉석 흑백',
    process: '자동 현상',
    description: 'Instax Mini 규격 전용 흑백 즉석필름입니다.',
  },
  {
    name: 'Fujifilm Instax Square Color',
    format: ['Instax Square'],
    iso: 800,
    type: '즉석 컬러',
    process: '자동 현상',
    description: '정사각형 사진을 출력하는 즉석필름입니다.',
  },
  {
    name: 'Fujifilm Instax Wide Color',
    format: ['Instax Wide'],
    iso: 800,
    type: '즉석 컬러',
    process: '자동 현상',
    description: '넓은 화면의 즉석사진을 촬영할 수 있습니다.',
  },
  {
    name: 'Fujifilm Instax Wide Monochrome',
    format: ['Instax Wide'],
    iso: 800,
    type: '즉석 흑백',
    process: '자동 현상',
    description: 'Instax Wide 전용 흑백 즉석필름입니다.',
  },
  {
    name: 'Polaroid Color i-Type',
    format: ['i-Type'],
    iso: 640,
    type: '즉석 컬러',
    process: '자동 현상',
    description: '배터리가 내장된 최신 i-Type 카메라용 필름입니다.',
  },
  {
    name: 'Polaroid B&W i-Type',
    format: ['i-Type'],
    iso: 640,
    type: '즉석 흑백',
    process: '자동 현상',
    description: 'i-Type 카메라 전용 흑백 필름입니다.',
  },
  {
    name: 'Polaroid Color 600',
    format: ['Polaroid 600'],
    iso: 640,
    type: '즉석 컬러',
    process: '자동 현상',
    description: '필름 팩에 배터리가 포함된 600 규격 필름입니다.',
  },
  {
    name: 'Polaroid B&W 600',
    format: ['Polaroid 600'],
    iso: 640,
    type: '즉석 흑백',
    process: '자동 현상',
    description: '600 규격의 흑백 즉석필름입니다.',
  },
  {
    name: 'Polaroid Color SX-70',
    format: ['SX-70'],
    iso: 160,
    type: '즉석 컬러',
    process: '자동 현상',
    description: 'SX-70 규격에 맞는 저감도 즉석필름입니다.',
  },
  {
    name: 'Polaroid B&W SX-70',
    format: ['SX-70'],
    iso: 160,
    type: '즉석 흑백',
    process: '자동 현상',
    description: 'SX-70 규격의 흑백 즉석필름입니다.',
  },
  {
    name: 'Polaroid Go Color',
    format: ['Polaroid Go'],
    iso: 640,
    type: '즉석 컬러',
    process: '자동 현상',
    description: 'Polaroid Go 카메라 전용 소형 즉석필름입니다.',
  },
]

const formatInfo: Record<string, string> = {
  '35mm': '135 규격의 일반적인 롤필름입니다.',
  '120': '중형카메라에서 사용하는 롤필름입니다. 촬영 매수는 카메라와 필름백에 따라 달라집니다.',
  '110': '소형 포켓카메라용 카트리지 필름입니다.',
  '126': '구형 카트리지 규격입니다. 일반적인 35mm 필름과 직접 호환되지 않습니다.',
  'Instax Mini': '인스탁스 미니 전용 즉석필름입니다.',
  'Instax Square': '인스탁스 스퀘어 전용 즉석필름입니다.',
  'Instax Wide': '인스탁스 와이드 전용 즉석필름입니다.',
  'i-Type': '최신 폴라로이드 카메라용 배터리 없는 필름 팩입니다.',
  'Polaroid 600': '배터리가 포함된 폴라로이드 600 규격입니다.',
  'SX-70': '폴라로이드 SX-70 전용 규격입니다.',
  'Polaroid Go': '폴라로이드 Go 전용 소형 필름입니다.',
}

const emptyInfo: WikiInfo = {
  image: '',
  description: '',
  url: '',
  imageSource: '',
}

const wikiCache = new Map<string, WikiInfo>()

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9가-힣]/g, '')
}

function google(value: string) {
  return 'https://www.google.com/search?q=' +
    encodeURIComponent(value)
}

async function fetchWiki(
  name: string,
  signal?: AbortSignal
): Promise<WikiInfo> {
  if (wikiCache.has(name)) {
    return wikiCache.get(name)!
  }

  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `"${name}"`,
    gsrnamespace: '0',
    gsrlimit: '8',
    prop: 'pageimages|extracts|info',
    pithumbsize: '700',
    exintro: '1',
    explaintext: '1',
    exlimit: 'max',
    inprop: 'url',
    format: 'json',
    formatversion: '2',
    origin: '*',
  })

  const response = await fetch(
    'https://en.wikipedia.org/w/api.php?' + params,
    { signal }
  )

  if (!response.ok) {
    throw new Error('API 연결 실패')
  }

  const data = await response.json()

  const pages = data.query?.pages || []

  const page = pages.find(
    (item: { title: string }) =>
      normalize(item.title) === normalize(name) ||
      normalize(item.title) === normalize(name + ' camera') ||
      normalize(item.title) === normalize(name + ' film')
  )

  let result: WikiInfo = {
    image: page?.thumbnail?.source || '',
    description: page?.extract || '',
    url: page?.fullurl || '',
    imageSource: page?.pageimage
      ? 'https://commons.wikimedia.org/wiki/File:' +
        encodeURIComponent(page.pageimage)
      : '',
  }

  if (!result.image) {
    const imageParams = new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrsearch: `"${name}"`,
      gsrnamespace: '6',
      gsrlimit: '12',
      prop: 'imageinfo',
      iiprop: 'url',
      iiurlwidth: '650',
      format: 'json',
      formatversion: '2',
      origin: '*',
    })

    const imageResponse = await fetch(
      'https://commons.wikimedia.org/w/api.php?' +
        imageParams,
      { signal }
    )

    if (imageResponse.ok) {
      const imageData = await imageResponse.json()

      const imagePage = (
        imageData.query?.pages || []
      ).find(
        (item: {
          title: string
          imageinfo?: { thumburl?: string }[]
        }) =>
          normalize(item.title).includes(normalize(name)) &&
          !/sample|taken with|photographed|test shot/i.test(item.title) &&
          item.imageinfo?.[0]?.thumburl
      )

      if (imagePage) {
        result = {
          ...result,
          image: imagePage.imageinfo[0].thumburl,
          imageSource:
            'https://commons.wikimedia.org/wiki/' +
            encodeURIComponent(imagePage.title),
        }
      }
    }
  }

  wikiCache.set(name, result)
  return result
}

function useWiki(name: string) {
  const [info, setInfo] = useState<WikiInfo>(emptyInfo)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!name) return

    const controller = new AbortController()

    setInfo(emptyInfo)
    setLoading(true)

    fetchWiki(name, controller.signal)
      .then(result => {
        if (!controller.signal.aborted) {
          setInfo(result)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setInfo(emptyInfo)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [name])

  return { info, loading }
}
const filmPhotoCache = new Map<string, WikiInfo>()

async function fetchFilmPhoto(
  name: string,
  signal?: AbortSignal
): Promise<WikiInfo> {
  const cached = filmPhotoCache.get(name)
  if (cached) return cached

  const searches = [
    `"${name}" cartridge`,
    `"${name}" packaging`,
    `"${name}" film roll`,
    `"${name}"`
  ]

  for (const search of searches) {
    const params = new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrsearch: search,
      gsrnamespace: '6',
      gsrlimit: '20',
      prop: 'imageinfo',
      iiprop: 'url|mime',
      iiurlwidth: '700',
      format: 'json',
      formatversion: '2',
      origin: '*'
    })

    const response = await fetch(
      'https://commons.wikimedia.org/w/api.php?' + params,
      { signal }
    )

    if (!response.ok) continue

    const data = await response.json()

    type ImagePage = {
      title: string
      imageinfo?: {
        thumburl?: string
        url?: string
        descriptionurl?: string
        mime?: string
      }[]
    }

    const pages: ImagePage[] = data.query?.pages || []

    const candidates = pages.filter(page => {
      const title = page.title.toLowerCase()
      const image = page.imageinfo?.[0]

      return (
        normalize(title).includes(normalize(name)) &&
        /cartridge|packaging|package|box|canister|cassette|film roll|film pack/.test(title) &&
        !/sample|taken with|photographed|test shot|scanned|landscape|portrait/.test(title) &&
        image?.mime?.startsWith('image/') &&
        image?.mime !== 'image/svg+xml'
      )
    })

    const page = candidates[0]
    const image = page?.imageinfo?.[0]

    if (image?.thumburl || image?.url) {
      const result: WikiInfo = {
        image: image.thumburl || image.url || '',
        description: '',
        url: '',
        imageSource: image.descriptionurl ||
          'https://commons.wikimedia.org/wiki/' +
          encodeURIComponent(page.title)
      }

      filmPhotoCache.set(name, result)
      return result
    }
  }

  filmPhotoCache.set(name, emptyInfo)
  return emptyInfo
}

function useFilmPhoto(name: string) {
  const [info, setInfo] = useState<WikiInfo>(emptyInfo)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!name) return

    const controller = new AbortController()

    setInfo(emptyInfo)
    setLoading(true)

    fetchFilmPhoto(name, controller.signal)
      .then(result => {
        if (!controller.signal.aborted) {
          setInfo(result)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setInfo(emptyInfo)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [name])

  return { info, loading }
}
function ProductImage({
  name,
  film = false,
}: {
  name: string
  film?: boolean
}) {
  const cameraResult = useWiki(film ? '' : name)
const filmResult = useFilmPhoto(film ? name : '')

const { info, loading } = film
  ? filmResult
  : cameraResult
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [name, info.image])

  return (
    <div className="fc-image">
      {info.image && !failed ? (
        <img
          src={info.image}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="fc-placeholder">
          {film ? (
            <svg viewBox="0 0 120 120" width="95">
              <rect
                x="30" y="20"
                width="60" height="80"
                rx="12"
                fill="#29251c"
                stroke="#c9a36b"
                strokeWidth="2"
              />
              <rect
                x="35" y="40"
                width="50" height="40"
                rx="4"
                fill="#b58b48"
              />
              <rect
                x="45" y="10"
                width="30" height="12"
                rx="3"
                fill="#62513b"
              />
              <text
                x="60" y="65"
                fill="#17140e"
                textAnchor="middle"
                fontSize="15"
                fontWeight="bold"
              >
                FILM
              </text>
            </svg>
          ) : (
            <svg viewBox="0 0 160 120" width="125">
              <rect
                x="12" y="30"
                width="136" height="78"
                rx="10"
                fill="#302a20"
                stroke="#c9a36b"
                strokeWidth="2"
              />
              <path
                d="M48 30 L60 13 H100 L112 30"
                fill="#302a20"
                stroke="#c9a36b"
                strokeWidth="2"
              />
              <circle
                cx="80" cy="69" r="33"
                fill="#151713"
                stroke="#8e7956"
                strokeWidth="4"
              />
              <circle
                cx="80" cy="69" r="22"
                fill="#263b3b"
                stroke="#625b49"
                strokeWidth="3"
              />
              <circle
                cx="73" cy="61" r="7"
                fill="#e5d3a8"
                opacity=".3"
              />
            </svg>
          )}

          <small>
            {loading
              ? '사진 조회 중...'
              : '제품 사진 미등록'}
          </small>
        </div>
      )}
    </div>
  )
}

function FilmCard({
  film,
  onClick,
}: {
  film: Film
  onClick: () => void
}) {
  return (
    <button
      className="fc-card"
      onClick={onClick}
    >
      <ProductImage name={film.name} film />

      <div className="fc-card-body">
        <span className="fc-tag">
          {film.type}
        </span>

        <h3>{film.name}</h3>

        <div className="fc-mini-grid">
          <div>
            <small>감도</small>
            <strong>ISO / EI {film.iso}</strong>
          </div>

          <div>
            <small>현상 방식</small>
            <strong>{film.process}</strong>
          </div>
        </div>

        <small>{film.format.join(' · ')}</small>

        <p>{film.description}</p>

        <span className="fc-more">
          필름 상세 정보 →
        </span>
      </div>
    </button>
  )
}

function CameraCard({
  camera,
  onClick,
}: {
  camera: Camera
  onClick: () => void
}) {
  return (
    <button
      className="fc-card"
      onClick={onClick}
    >
      <ProductImage
        name={`${camera.brand} ${camera.name}`}
      />

      <div className="fc-card-body">
        <div className="fc-tags">
          <span className="fc-tag">
            {camera.type}
          </span>

          {camera.format.map(format => (
            <span
              className="fc-tag"
              key={format}
            >
              {format}
            </span>
          ))}
        </div>

        <h3>
          {camera.brand} {camera.name}
        </h3>

        <small>초점 방식 · {camera.focus}</small>

        <span className="fc-more">
          카메라 및 호환 필름 보기 →
        </span>
      </div>
    </button>
  )
}

function CameraDetail({
  camera,
  onFilm,
}: {
  camera: Camera
  onFilm: (film: Film) => void
}) {
  const { info, loading } = useWiki(
    `${camera.brand} ${camera.name}`
  )

  const [filter, setFilter] = useState('전체')
  const [filmQuery, setFilmQuery] = useState('')
  const [isoFilter, setIsoFilter] = useState('전체')

  const compatible = films.filter(film =>
    film.format.some(format =>
      camera.format.includes(format)
    )
  )

  const filtered = compatible.filter(film =>
    (filter === '전체' || film.type === filter) &&
    (isoFilter === '전체' ||
      film.iso === Number(isoFilter)) &&
    normalize(film.name).includes(
      normalize(filmQuery)
    )
  )

  const types = [
    '전체',
    ...new Set(compatible.map(film => film.type)),
  ]

  const isoValues = [
    ...new Set(compatible.map(film => film.iso)),
  ].sort((a, b) => a - b)

  return (
    <>
      <div className="fc-panel">
        <div className="fc-detail-top">
          <ProductImage
            name={`${camera.brand} ${camera.name}`}
          />

          <div className="fc-detail-text">
            <small>FILM CAMERA / {camera.brand}</small>

            <h2>
              {camera.brand} {camera.name}
            </h2>

            <div className="fc-tags">
              <span className="fc-tag">
                {camera.type}
              </span>

              {camera.format.map(format => (
                <span
                  key={format}
                  className="fc-tag"
                >
                  {format}
                </span>
              ))}
            </div>

            <p>
              {loading
                ? '공개 API에서 제품 정보를 조회하고 있습니다...'
                : info.description ||
                  `${camera.brand}의 ${camera.type}입니다. ${camera.format.join(', ')} 규격의 필름을 사용하는 모델입니다.`}
            </p>

            {info.imageSource && (
              <a
                href={info.imageSource}
                target="_blank"
                rel="noreferrer"
              >
                제품 사진 원본 및 라이선스 ↗
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="fc-panel">
        <h3>카메라 기본 사양</h3>

        <div className="fc-spec-grid">
          {[
            ['제조사', camera.brand],
            ['모델명', camera.name],
            ['카메라 종류', camera.type],
            ['필름 규격', camera.format.join(' / ')],
            ['초점 방식', camera.focus],
            ['호환 필름 목록', `${compatible.length}개`],
          ].map(([label, value]) => (
            <div
              className="fc-spec"
              key={label}
            >
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="fc-panel">
        <h3>사용 가능한 필름 규격</h3>

        {camera.format.map(format => (
          <div
            className="fc-format-info"
            key={format}
          >
            <strong>{format}</strong>
            <p>{formatInfo[format]}</p>
          </div>
        ))}

        <div className="fc-note">
          필름 규격을 기준으로 분류한 결과입니다.
          중형카메라는 장착된 필름백을 확인하고,
          자동카메라는 지원 ISO 및 DX 코드 인식
          범위를 확인하세요.
        </div>
      </div>

      <div className="fc-panel">
        <small>COMPATIBLE FILMS</small>

        <h3>
          이 카메라에 사용할 수 있는 필름
        </h3>

        <p className="fc-muted">
          {camera.brand} {camera.name} ·{' '}
          {camera.format.join(' / ')}
        </p>

        <input
          className="fc-search"
          value={filmQuery}
          onChange={event =>
            setFilmQuery(event.target.value)
          }
          placeholder="필름 검색 · Kodak, Portra, Ilford..."
        />

        <div className="fc-toolbar">
          {types.map(type => (
            <button
              key={type}
              className={
                filter === type ? 'fc-active' : ''
              }
              onClick={() => setFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="fc-toolbar">
          <select
            value={isoFilter}
            onChange={event =>
              setIsoFilter(event.target.value)
            }
          >
            <option value="전체">
              전체 ISO / EI
            </option>

            {isoValues.map(iso => (
              <option key={iso} value={iso}>
                ISO / EI {iso}
              </option>
            ))}
          </select>

          <small>
            규격 일치 필름 {filtered.length}개
          </small>
        </div>

        <div className="fc-grid">
          {filtered.map(film => (
            <FilmCard
              key={film.name}
              film={film}
              onClick={() => onFilm(film)}
            />
          ))}
        </div>

        {!filtered.length && (
          <div className="fc-note">
            {compatible.length
              ? '조건에 맞는 필름이 없습니다. 검색 조건을 변경해 주세요.'
              : '현재 등록된 호환 필름이 없습니다. 단종 규격 또는 특수 필름일 수 있으므로 모델별 정보를 확인하세요.'}
          </div>
        )}
      </div>

      <div className="fc-panel">
        <h3>이 카메라 더 알아보기</h3>

        <div className="fc-link-grid">
          {[
            [
              '제품 상세 사양',
              google(`${camera.brand} ${camera.name} specifications`),
            ],
            [
              '카메라 사용 설명서',
              google(`${camera.brand} ${camera.name} manual`),
            ],
            [
              '실제 촬영 사진',
              google(`${camera.brand} ${camera.name} sample photos`),
            ],
            [
              '영상 리뷰',
              'https://www.youtube.com/results?search_query=' +
                encodeURIComponent(
                  `${camera.brand} ${camera.name} review`
                ),
            ],
            [
              '블로그 사용 후기',
              'https://search.naver.com/search.naver?query=' +
                encodeURIComponent(
                  `${camera.brand} ${camera.name} 필름카메라 후기`
                ),
            ],
            [
              '필름 호환 정보',
              google(`${camera.brand} ${camera.name} film format ISO manual`),
            ],
          ].map(([label, url]) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="fc-link"
            >
              {label} ↗
            </a>
          ))}

          {websites[camera.brand] && (
            <a
              className="fc-link"
              href={websites[camera.brand]}
              target="_blank"
              rel="noreferrer"
            >
              제조사 홈페이지 ↗
            </a>
          )}

          {info.url && (
            <a
              className="fc-link"
              href={info.url}
              target="_blank"
              rel="noreferrer"
            >
              백과사전 원본 문서 ↗
            </a>
          )}
        </div>
      </div>
    </>
  )
}

function FilmDetail({
  film,
  camera,
}: {
  film: Film
  camera: Camera | null
}) {
  const { info } = useWiki(film.name)

  const matchingFormats = camera
    ? film.format.filter(format =>
        camera.format.includes(format)
      )
    : film.format

  const compatibleCameras = cameras.filter(item =>
    item.format.some(format =>
      film.format.includes(format)
    )
  )

  const recommended =
    film.iso <= 125
      ? '맑은 날 · 풍경 · 밝은 야외'
      : film.iso <= 200
      ? '일상 · 여행 · 주간 촬영'
      : film.iso <= 400
      ? '스냅 · 흐린 날 · 다양한 환경'
      : '실내 · 저녁 · 빛이 부족한 환경'

  return (
    <>
      <div className="fc-panel">
        <div className="fc-detail-top">
          <ProductImage name={film.name} film />

          <div className="fc-detail-text">
            <small>FILM COLLECTION</small>
            <h2>{film.name}</h2>

            <span className="fc-tag">
              {film.type}
            </span>

            <p>{film.description}</p>

            {camera && (
              <div className="fc-compatible">
                ✓ {camera.brand} {camera.name}
                <br />
                일치하는 필름 규격:{' '}
                {matchingFormats.join(', ')}
              </div>
            )}

            {info.imageSource && (
              <a
                href={info.imageSource}
                target="_blank"
                rel="noreferrer"
              >
                사진 원본 및 라이선스 ↗
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="fc-panel">
        <h3>필름 상세 정보</h3>

        <div className="fc-spec-grid">
          {[
            ['필름 감도', `ISO / EI ${film.iso}`],
            ['필름 종류', film.type],
            ['제공 규격', film.format.join(' / ')],
            ['현상 방식', film.process],
            ['선택 가능 규격', matchingFormats.join(' / ')],
            ['추천 환경', recommended],
          ].map(([label, value]) => (
            <div
              className="fc-spec"
              key={label}
            >
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        <div className="fc-note">
          필름 규격이 일치하더라도 카메라의
          감도 설정 범위와 자동노출 지원 여부를
          확인해야 합니다. 추천 환경은 감도에
          따른 일반적인 참고 정보입니다.
        </div>
      </div>

      <div className="fc-panel">
        <h3>이 필름과 규격이 일치하는 카메라</h3>

        <p className="fc-muted">
          등록된 카메라 중 {compatibleCameras.length}개
          모델의 필름 규격이 일치합니다.
        </p>

        <div className="fc-tags">
          {compatibleCameras.slice(0, 30).map(item => (
            <span
              className="fc-tag"
              key={item.brand + item.name}
            >
              {item.brand} {item.name}
            </span>
          ))}
        </div>
      </div>

      <div className="fc-panel">
        <h3>이 필름 더 알아보기</h3>

        <div className="fc-link-grid">
          {[
            [
              '실제 필름 촬영 사진',
              google(film.name + ' sample photos'),
            ],
            [
              '필름 공식 사양',
              google(film.name + ' official datasheet'),
            ],
            [
              '필름 색감 및 사용 후기',
              google(film.name + ' 필름 색감 후기'),
            ],
            [
              '영상 리뷰',
              'https://www.youtube.com/results?search_query=' +
                encodeURIComponent(film.name + ' review'),
            ],
          ].map(([label, url]) => (
            <a
              className="fc-link"
              key={label}
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              {label} ↗
            </a>
          ))}
        </div>
      </div>
    </>
  )
}

function FilmCameraPage(
  _props: {
    onMove?: (menu: any) => void
  }
) {
  const [brand, setBrand] = useState('')
  const [brandQuery, setBrandQuery] = useState('')
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('카메라')
  const [format, setFormat] = useState('전체')
  const [type, setType] = useState('전체')
  const [visible, setVisible] = useState(12)

  const [selectedCamera, setSelectedCamera] =
    useState<Camera | null>(null)

  const [selectedFilm, setSelectedFilm] =
    useState<Film | null>(null)

  function scrollTop() {
    requestAnimationFrame(() => {
      document
        .querySelector('.fc-page')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    })
  }

  function chooseBrand(name: string) {
    setBrand(name)
    setQuery('')
    setFormat('전체')
    setType('전체')
    setTab('카메라')
    setVisible(12)
    setSelectedCamera(null)
    setSelectedFilm(null)
    scrollTop()
  }

  function chooseCamera(camera: Camera) {
    setSelectedCamera(camera)
    setSelectedFilm(null)
    scrollTop()
  }

  function chooseFilm(film: Film) {
    setSelectedFilm(film)
    scrollTop()
  }

  function back() {
    if (selectedFilm) {
      setSelectedFilm(null)
    } else if (selectedCamera) {
      setSelectedCamera(null)
    } else {
      setBrand('')
      setQuery('')
      setFormat('전체')
      setType('전체')
    }

    scrollTop()
  }

  const brandCameras = cameras.filter(
    camera => camera.brand === brand
  )

  const formats = [
    '전체',
    ...new Set(
      brandCameras.flatMap(camera => camera.format)
    ),
  ]

  const cameraTypes = [
    '전체',
    ...new Set(
      brandCameras.map(camera => camera.type)
    ),
  ]

  const filteredCameras = brandCameras.filter(
    camera =>
      normalize(
        camera.brand + camera.name
      ).includes(normalize(query)) &&
      (format === '전체' ||
        camera.format.includes(format)) &&
      (type === '전체' || camera.type === type)
  )

  const filteredFilms = films.filter(
    film =>
      normalize(film.name).includes(normalize(query)) &&
      film.format.some(item => formats.includes(item)) &&
      (format === '전체' ||
        film.format.includes(format))
  )

  const filteredBrands = brands.filter(
    ([name, korean]) =>
      normalize(name + korean).includes(
        normalize(brandQuery)
      )
  )

  return (
    <section className="fc-page">
      <style>{`
        .fc-page {
          width:100%;
          min-width:0;
          padding:10px 0 40px;
          color:#f4eee1;
          line-height:1.65;
        }

        .fc-page * {
          box-sizing:border-box;
        }

        .fc-page h2,
        .fc-page h3,
        .fc-page p {
          margin:0;
          line-height:1.6;
        }

        .fc-page small {
          color:#b3a58d;
          line-height:1.6;
        }

        .fc-page button,
        .fc-page input,
        .fc-page select {
          font:inherit;
        }

        .fc-page button {
          cursor:pointer;
          border:1px solid #51442f;
          background:#262117;
          color:#e7d4ad;
          border-radius:9px;
          padding:12px 17px;
          line-height:1.5;
        }

        .fc-page button:hover {
          border-color:#d5ad6b;
          background:#352b1d;
        }

        .fc-page a {
          color:#e8c78d;
          text-decoration:none;
        }

        .fc-hero {
          padding:32px;
          border:1px solid #403829;
          border-radius:12px;
          background:linear-gradient(
            135deg,#302719,#17140f
          );
          margin-bottom:22px;
        }

        .fc-hero small {
          color:#d5ad6b;
          letter-spacing:3px;
          font-size:11px;
        }

        .fc-hero h2 {
          color:#f5eddd;
          font-size:28px;
          margin:10px 0;
        }

        .fc-hero p,
        .fc-muted {
          color:#b3a58d;
          font-size:14px;
        }

        .fc-brand-grid,
        .fc-grid {
          display:grid;
          grid-template-columns:
            repeat(4,minmax(0,1fr));
          gap:16px;
        }

        .fc-page .fc-brand {
          min-height:160px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          gap:10px;
          background:linear-gradient(
            145deg,#292319,#191610
          );
          transition:transform .2s;
        }

        .fc-page .fc-brand:hover {
          transform:translateY(-3px);
        }

        .fc-brand strong {
          font-size:25px;
          color:#e8c78d;
          line-height:1.4;
        }

        .fc-search,
        .fc-page select {
          border:1px solid #51442f;
          border-radius:9px;
          background:#211d15;
          color:#f4eee1;
          padding:13px 17px;
          outline:none;
          line-height:1.5;
        }

        .fc-search {
          width:100%;
          margin:18px 0;
        }

        .fc-search:focus,
        .fc-page select:focus {
          border-color:#d5ad6b;
        }

        .fc-search::placeholder {
          color:#91836e;
        }

        .fc-toolbar {
          display:flex;
          align-items:center;
          flex-wrap:wrap;
          gap:10px;
          margin:14px 0 20px;
        }

        .fc-page .fc-active {
          background:#d5ad6b;
          color:#19150f;
          border-color:#d5ad6b;
          font-weight:700;
        }

        .fc-page .fc-card {
          display:flex;
          flex-direction:column;
          align-items:stretch;
          min-width:0;
          padding:0;
          text-align:left;
          overflow:hidden;
          background:#1e1a13;
          border:1px solid #403829;
          border-radius:12px;
        }

        .fc-image {
          width:100%;
          aspect-ratio:4/3;
          background:#e9e5dc;
          overflow:hidden;
          display:flex;
          align-items:center;
          justify-content:center;
        }

        .fc-image img {
          width:100%;
          height:100%;
          object-fit:contain;
          padding:16px;
        }

        .fc-placeholder {
          width:100%;
          height:100%;
          min-height:150px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          gap:12px;
          background:radial-gradient(
            circle,#393122,#1a1711
          );
        }

        .fc-card-body {
          padding:17px;
          display:flex;
          flex-direction:column;
          gap:10px;
          flex:1;
        }

        .fc-card-body h3 {
          font-size:16px;
          color:#f1e5d0;
          overflow-wrap:anywhere;
        }

        .fc-card-body p {
          color:#b3a58d;
          font-size:12px;
          line-height:1.8;
        }

        .fc-tag {
          display:inline-block;
          align-self:flex-start;
          padding:5px 9px;
          background:#393020;
          color:#e3c38b;
          border-radius:6px;
          font-size:12px;
          line-height:1.5;
        }

        .fc-tags {
          display:flex;
          flex-wrap:wrap;
          gap:8px;
          margin:6px 0;
        }

        .fc-more {
          color:#d5ad6b;
          font-size:12px;
          margin-top:auto;
          padding-top:10px;
        }

        .fc-mini-grid {
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:8px;
        }

        .fc-mini-grid div {
          display:flex;
          flex-direction:column;
          gap:5px;
          padding:10px;
          background:#292319;
          border-radius:6px;
          min-width:0;
        }

        .fc-mini-grid strong {
          color:#e8c78d;
          font-size:13px;
          overflow-wrap:anywhere;
        }

        .fc-panel {
          padding:26px;
          margin-bottom:18px;
          background:#1c1912;
          border:1px solid #403829;
          border-radius:12px;
        }

        .fc-panel > h3 {
          color:#e9ca91;
          font-size:21px;
          margin-bottom:18px;
        }

        .fc-panel > small {
          color:#d5ad6b;
          letter-spacing:2px;
        }

        .fc-detail-top {
          display:grid;
          grid-template-columns:
            minmax(0,1fr) minmax(0,1fr);
          align-items:start;
          gap:28px;
        }

        .fc-detail-top .fc-image {
          border-radius:10px;
        }

        .fc-detail-text {
          display:flex;
          flex-direction:column;
          gap:16px;
          min-width:0;
        }

        .fc-detail-text h2 {
          color:#f4ead6;
          font-size:30px;
          overflow-wrap:anywhere;
        }

        .fc-detail-text p {
          color:#c8bba4;
          font-size:14px;
          line-height:1.9;
          white-space:pre-line;
        }

        .fc-spec-grid {
          display:grid;
          grid-template-columns:
            repeat(3,minmax(0,1fr));
          gap:12px;
        }

        .fc-spec {
          display:flex;
          flex-direction:column;
          gap:10px;
          padding:18px;
          border:1px solid #493d2a;
          border-radius:9px;
          background:#292319;
          min-width:0;
        }

        .fc-spec strong {
          color:#e8c78d;
          font-size:18px;
          line-height:1.6;
          overflow-wrap:anywhere;
        }

        .fc-format-info {
          padding:18px;
          margin-bottom:12px;
          background:#292319;
          border:1px solid #51442f;
          border-radius:9px;
        }

        .fc-format-info strong {
          color:#e8c78d;
          font-size:21px;
        }

        .fc-format-info p {
          color:#c8bba4;
          font-size:14px;
          margin-top:8px;
        }

        .fc-note {
          padding:16px;
          margin:18px 0;
          border:1px solid #51442f;
          background:#292319;
          border-radius:9px;
          color:#d8c29b;
          font-size:13px;
          line-height:1.9;
        }

        .fc-compatible {
          padding:16px;
          background:#20291c;
          color:#b6d4a3;
          border:1px solid #485e3c;
          border-radius:9px;
          line-height:1.8;
        }

        .fc-link-grid {
          display:grid;
          grid-template-columns:
            repeat(3,minmax(0,1fr));
          gap:12px;
        }

        .fc-page .fc-link {
          display:block;
          padding:20px;
          border:1px solid #51442f;
          background:#292319;
          border-radius:9px;
          color:#e8c78d;
        }

        .fc-page .fc-link:hover {
          border-color:#d5ad6b;
          background:#403321;
        }

        .fc-center {
          display:flex;
          justify-content:center;
          margin:24px 0;
        }

        @media(max-width:1200px) {
          .fc-grid,
          .fc-brand-grid {
            grid-template-columns:
              repeat(3,minmax(0,1fr));
          }
        }

        @media(max-width:850px) {
          .fc-grid,
          .fc-brand-grid,
          .fc-spec-grid,
          .fc-link-grid {
            grid-template-columns:
              repeat(2,minmax(0,1fr));
          }

          .fc-detail-top {
            grid-template-columns:1fr;
          }
        }

        @media(max-width:500px) {
          .fc-panel,
          .fc-hero {
            padding:16px;
          }

          .fc-brand strong {
            font-size:18px;
          }

          .fc-page .fc-brand {
            min-height:130px;
          }

          .fc-card-body {
            padding:12px;
          }

          .fc-card-body h3 {
            font-size:14px;
          }

          .fc-mini-grid,
          .fc-link-grid {
            grid-template-columns:1fr;
          }

          .fc-detail-text h2 {
            font-size:23px;
          }

          .fc-spec strong {
            font-size:15px;
          }
        }
      `}</style>

      {!brand && (
        <>
          <div className="fc-hero">
            <small>ANALOG CAMERA DATABASE</small>

            <h2>
              어떤 필름카메라를 찾으시나요?
            </h2>

            <p>
              브랜드별 필름카메라와
              카메라에 맞는 필름을 탐색하세요.
            </p>
          </div>

          <input
            className="fc-search"
            value={brandQuery}
            onChange={event =>
              setBrandQuery(event.target.value)
            }
            placeholder="브랜드 검색 · 캐논, 니콘, 라이카..."
          />

          <div className="fc-toolbar">
            <small>
              {brands.length}개 브랜드 ·{' '}
              {cameras.length}개 카메라 ·{' '}
              {films.length}개 필름
            </small>
          </div>

          <div className="fc-brand-grid">
            {filteredBrands.map(([name, korean]) => (
              <button
                className="fc-brand"
                key={name}
                onClick={() => chooseBrand(name)}
              >
                <strong>{name}</strong>

                <small>{korean}</small>

                <span className="fc-tag">
                  {
                    cameras.filter(
                      camera => camera.brand === name
                    ).length
                  }개 모델
                </span>

                <small>필름카메라 탐색 →</small>
              </button>
            ))}
          </div>
        </>
      )}

      {brand && !selectedCamera && !selectedFilm && (
        <>
          <div className="fc-toolbar">
            <button onClick={back}>
              ← 브랜드 선택
            </button>

            <small>
              ANALOG CAMERA / {brand}
            </small>
          </div>

          <div className="fc-hero">
            <small>{brand}</small>
            <h2>{brand} 필름카메라</h2>

            <p>
              카메라 모델을 선택하거나
              해당 브랜드에서 사용하는 필름
              규격을 탐색하세요.
            </p>
          </div>

          <div className="fc-toolbar">
            {['카메라', '필름'].map(item => (
              <button
                key={item}
                className={
                  tab === item ? 'fc-active' : ''
                }
                onClick={() => {
                  setTab(item)
                  setQuery('')
                  setType('전체')
                  setFormat('전체')
                  setVisible(12)
                }}
              >
                {item === '카메라'
                  ? '카메라 모델'
                  : '필름 카테고리'}
              </button>
            ))}
          </div>

          {tab === '필름' && (
            <div className="fc-note">
              이 목록은 {brand}의 등록된 카메라에서
              사용되는 필름 규격을 모아 보여줍니다.
              정확한 호환 필름을 확인하려면
              카메라 모델을 먼저 선택하세요.
            </div>
          )}

          <input
            className="fc-search"
            value={query}
            onChange={event => {
              setQuery(event.target.value)
              setVisible(12)
            }}
            placeholder={
              tab === '카메라'
                ? '카메라 모델명 검색...'
                : '필름 모델명 검색...'
            }
          />

          <div className="fc-toolbar">
            {formats.map(item => (
              <button
                key={item}
                className={
                  format === item ? 'fc-active' : ''
                }
                onClick={() => {
                  setFormat(item)
                  setVisible(12)
                }}
              >
                {item}
              </button>
            ))}
          </div>

          {tab === '카메라' && (
            <div className="fc-toolbar">
              <select
                value={type}
                onChange={event => {
                  setType(event.target.value)
                  setVisible(12)
                }}
              >
                {cameraTypes.map(item => (
                  <option key={item} value={item}>
                    {item === '전체'
                      ? '전체 카메라 종류'
                      : item}
                  </option>
                ))}
              </select>

              <small>
                검색 결과 {filteredCameras.length}개
              </small>
            </div>
          )}

          {tab === '카메라' ? (
            <>
              <div className="fc-grid">
                {filteredCameras
                  .slice(0, visible)
                  .map(camera => (
                    <CameraCard
                      key={camera.brand + camera.name}
                      camera={camera}
                      onClick={() => chooseCamera(camera)}
                    />
                  ))}
              </div>

              {!filteredCameras.length && (
                <div className="fc-note">
                  검색 결과가 없습니다.
                </div>
              )}
            </>
          ) : (
            <>
              <div className="fc-toolbar">
                <small>
                  필름 검색 결과 {filteredFilms.length}개
                </small>
              </div>

              <div className="fc-grid">
                {filteredFilms
                  .slice(0, visible)
                  .map(film => (
                    <FilmCard
                      key={film.name}
                      film={film}
                      onClick={() => chooseFilm(film)}
                    />
                  ))}
              </div>

              {!filteredFilms.length && (
                <div className="fc-note">
                  등록된 필름이 없습니다.
                </div>
              )}
            </>
          )}

          {(tab === '카메라'
            ? filteredCameras.length
            : filteredFilms.length) > visible && (
            <div className="fc-center">
              <button
                onClick={() =>
                  setVisible(old => old + 12)
                }
              >
                더 보기
              </button>
            </div>
          )}
        </>
      )}

      {selectedCamera && !selectedFilm && (
        <>
          <div className="fc-toolbar">
            <button onClick={back}>
              ← 카메라 목록
            </button>

            <small>
              {selectedCamera.brand} /{' '}
              {selectedCamera.name}
            </small>
          </div>

          <CameraDetail
            key={selectedCamera.brand + selectedCamera.name}
            camera={selectedCamera}
            onFilm={chooseFilm}
          />
        </>
      )}

      {selectedFilm && (
        <>
          <div className="fc-toolbar">
            <button onClick={back}>
              ← {selectedCamera
                ? '카메라 상세 정보'
                : '필름 목록'}
            </button>

            <small>{selectedFilm.name}</small>
          </div>

          <FilmDetail
            film={selectedFilm}
            camera={selectedCamera}
          />
        </>
      )}

      <div className="fc-note">
        데이터 출처:{' '}
        <a
          href="https://www.wikipedia.org/"
          target="_blank"
          rel="noreferrer"
        >
          Wikipedia
        </a>
        {' · '}
        <a
          href="https://commons.wikimedia.org/"
          target="_blank"
          rel="noreferrer"
        >
          Wikimedia Commons
        </a>
        {' · '}
        <a
          href="https://support.polaroid.com/hc/en-us/articles/115012394347-What-film-do-I-use-with-Polaroid-cameras"
          target="_blank"
          rel="noreferrer"
        >
          Polaroid 공식 호환 안내
        </a>

        <br />

        기본 카메라 및 필름 목록은 내장
        데이터이며, 사진과 추가 설명은
        공개 API를 통해 조회합니다.

        <br />

        필름 생산 및 판매 여부는 지역과
        시기에 따라 달라질 수 있습니다.
        실제 사용 전 카메라 설명서와
        필름 규격을 확인하세요.
      </div>
    </section>
  )
}

export default FilmCameraPage
