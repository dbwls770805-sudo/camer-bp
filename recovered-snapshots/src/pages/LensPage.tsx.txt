
import { useEffect, useState } from 'react'
import type { MenuId } from '../App'

type Brand = {
  name: string
  korean: string
  website: string
  aliases: string[]
  models: string[]
}

type Lens = {
  id: string
  name: string
  brand: string
  mount: string
  focal: string
  aperture: string
  kind: string
  category: string
  image: string
  description: string
  url: string
  pageId?: number
}

type Spec = {
  label: string
  value: string
}

type LensDetail = {
  image: string
  description: string
  url: string
  specs: Spec[]
}

const brands: Brand[] = [
  {
    name: 'Canon',
    korean: '캐논',
    website: 'https://kr.canon/',
    aliases: ['Canon'],
    models: [
      'RF 16mm F2.8 STM',
      'RF 24mm F1.8 Macro IS STM',
      'RF 28mm F2.8 STM',
      'RF 35mm F1.8 Macro IS STM',
      'RF 50mm F1.8 STM',
      'RF 50mm F1.2 L USM',
      'RF 85mm F1.2 L USM',
      'RF 85mm F2 Macro IS STM',
      'RF 100mm F2.8 L Macro IS USM',
      'RF 135mm F1.8 L IS USM',
      'RF 10-20mm F4 L IS STM',
      'RF 14-35mm F4 L IS USM',
      'RF 15-35mm F2.8 L IS USM',
      'RF 24-70mm F2.8 L IS USM',
      'RF 24-105mm F4 L IS USM',
      'RF 24-105mm F2.8 L IS USM Z',
      'RF 28-70mm F2 L USM',
      'RF 70-200mm F2.8 L IS USM',
      'RF 70-200mm F4 L IS USM',
      'RF 100-400mm F5.6-8 IS USM',
      'RF 100-500mm F4.5-7.1 L IS USM',
      'RF 200-800mm F6.3-9 IS USM',
      'RF 600mm F11 IS STM',
      'RF 800mm F11 IS STM',
      'RF-S 18-45mm F4.5-6.3 IS STM',
      'RF-S 18-150mm F3.5-6.3 IS STM',
      'RF-S 10-18mm F4.5-6.3 IS STM',
      'EF 50mm F1.8 STM',
      'EF 50mm F1.4 USM',
      'EF 85mm F1.8 USM',
      'EF 24-70mm F2.8 L II USM',
      'EF 24-105mm F4 L IS II USM',
      'EF 70-200mm F2.8 L IS III USM',
      'EF 100mm F2.8 L Macro IS USM',
      'EF 16-35mm F2.8 L III USM',
      'EF 100-400mm F4.5-5.6 L IS II USM',
      'EF-S 18-55mm F3.5-5.6 IS STM',
      'EF-S 10-18mm F4.5-5.6 IS STM',
      'EF-S 24mm F2.8 STM',
      'EF-M 22mm F2 STM',
      'EF-M 32mm F1.4 STM',
    ],
  },
  {
    name: 'SONY',
    korean: '소니',
    website: 'https://www.sony.co.kr/',
    aliases: ['Sony'],
    models: [
      'FE 12-24mm F2.8 GM',
      'FE 12-24mm F4 G',
      'FE 16-35mm F2.8 GM',
      'FE 16-35mm F2.8 GM II',
      'FE 16-35mm F4 PZ G',
      'FE 20-70mm F4 G',
      'FE 24-50mm F2.8 G',
      'FE 24-70mm F2.8 GM',
      'FE 24-70mm F2.8 GM II',
      'FE 24-105mm F4 G OSS',
      'FE 28-60mm F4-5.6',
      'FE 28-70mm F3.5-5.6 OSS',
      'FE 70-200mm F2.8 GM OSS',
      'FE 70-200mm F2.8 GM OSS II',
      'FE 70-200mm F4 Macro G OSS II',
      'FE 70-300mm F4.5-5.6 G OSS',
      'FE 100-400mm F4.5-5.6 GM OSS',
      'FE 200-600mm F5.6-6.3 G OSS',
      'FE 14mm F1.8 GM',
      'FE 20mm F1.8 G',
      'FE 24mm F1.4 GM',
      'FE 24mm F2.8 G',
      'FE 28mm F2',
      'FE 35mm F1.4 GM',
      'FE 35mm F1.8',
      'FE 40mm F2.5 G',
      'FE 50mm F1.2 GM',
      'FE 50mm F1.4 GM',
      'FE 50mm F1.8',
      'FE 50mm F2.5 G',
      'FE 55mm F1.8 ZA',
      'FE 85mm F1.4 GM',
      'FE 85mm F1.4 GM II',
      'FE 85mm F1.8',
      'FE 90mm F2.8 Macro G OSS',
      'FE 135mm F1.8 GM',
      'FE 300mm F2.8 GM OSS',
      'FE 400mm F2.8 GM OSS',
      'FE 600mm F4 GM OSS',
      'E 11mm F1.8',
      'E 15mm F1.4 G',
      'E 16-55mm F2.8 G',
      'E 18-105mm F4 G OSS',
      'E 18-135mm F3.5-5.6 OSS',
      'E 70-350mm F4.5-6.3 G OSS',
      'E 35mm F1.8 OSS',
      'E 50mm F1.8 OSS',
    ],
  },
  {
    name: 'Nikon',
    korean: '니콘',
    website: 'https://www.nikon-image.co.kr/',
    aliases: ['Nikon', 'Nikkor'],
    models: [
      'NIKKOR Z 14-24mm F2.8 S',
      'NIKKOR Z 14-30mm F4 S',
      'NIKKOR Z 17-28mm F2.8',
      'NIKKOR Z 24-70mm F2.8 S',
      'NIKKOR Z 24-70mm F4 S',
      'NIKKOR Z 24-120mm F4 S',
      'NIKKOR Z 24-200mm F4-6.3 VR',
      'NIKKOR Z 28-75mm F2.8',
      'NIKKOR Z 70-180mm F2.8',
      'NIKKOR Z 70-200mm F2.8 VR S',
      'NIKKOR Z 100-400mm F4.5-5.6 VR S',
      'NIKKOR Z 180-600mm F5.6-6.3 VR',
      'NIKKOR Z 20mm F1.8 S',
      'NIKKOR Z 24mm F1.8 S',
      'NIKKOR Z 26mm F2.8',
      'NIKKOR Z 28mm F2.8',
      'NIKKOR Z 35mm F1.8 S',
      'NIKKOR Z 40mm F2',
      'NIKKOR Z 50mm F1.2 S',
      'NIKKOR Z 50mm F1.8 S',
      'NIKKOR Z 58mm F0.95 S Noct',
      'NIKKOR Z 85mm F1.2 S',
      'NIKKOR Z 85mm F1.8 S',
      'NIKKOR Z MC 50mm F2.8',
      'NIKKOR Z MC 105mm F2.8 VR S',
      'NIKKOR Z 135mm F1.8 S Plena',
      'NIKKOR Z 400mm F4.5 VR S',
      'NIKKOR Z 600mm F6.3 VR S',
      'NIKKOR Z 800mm F6.3 VR S',
      'NIKKOR Z DX 16-50mm F3.5-6.3 VR',
      'NIKKOR Z DX 18-140mm F3.5-6.3 VR',
      'NIKKOR Z DX 24mm F1.7',
      'AF-S NIKKOR 50mm F1.8G',
      'AF-S NIKKOR 85mm F1.8G',
      'AF-S NIKKOR 24-70mm F2.8E ED VR',
      'AF-S NIKKOR 70-200mm F2.8E FL ED VR',
      'AF-S NIKKOR 200-500mm F5.6E ED VR',
      'AF-S NIKKOR 14-24mm F2.8G ED',
    ],
  },
  {
    name: 'FUJIFILM',
    korean: '후지필름',
    website: 'https://fujifilm-korea.co.kr/',
    aliases: ['Fujifilm', 'Fujinon'],
    models: [
      'XF 8mm F3.5 R WR',
      'XF 14mm F2.8 R',
      'XF 16mm F1.4 R WR',
      'XF 16mm F2.8 R WR',
      'XF 18mm F1.4 R LM WR',
      'XF 23mm F1.4 R LM WR',
      'XF 23mm F2 R WR',
      'XF 27mm F2.8 R WR',
      'XF 30mm F2.8 R LM WR Macro',
      'XF 33mm F1.4 R LM WR',
      'XF 35mm F1.4 R',
      'XF 35mm F2 R WR',
      'XF 50mm F1 R WR',
      'XF 50mm F2 R WR',
      'XF 56mm F1.2 R WR',
      'XF 80mm F2.8 R LM OIS WR Macro',
      'XF 90mm F2 R LM WR',
      'XF 200mm F2 R LM OIS WR',
      'XF 8-16mm F2.8 R LM WR',
      'XF 10-24mm F4 R OIS WR',
      'XF 16-55mm F2.8 R LM WR',
      'XF 16-80mm F4 R OIS WR',
      'XF 18-55mm F2.8-4 R LM OIS',
      'XF 18-120mm F4 LM PZ WR',
      'XF 18-135mm F3.5-5.6 R LM OIS WR',
      'XF 50-140mm F2.8 R LM OIS WR',
      'XF 55-200mm F3.5-4.8 R LM OIS',
      'XF 70-300mm F4-5.6 R LM OIS WR',
      'XF 100-400mm F4.5-5.6 R LM OIS WR',
      'XF 150-600mm F5.6-8 R LM OIS WR',
      'XC 15-45mm F3.5-5.6 OIS PZ',
      'XC 35mm F2',
      'XC 50-230mm F4.5-6.7 OIS II',
      'GF 23mm F4 R LM WR',
      'GF 45mm F2.8 R WR',
      'GF 55mm F1.7 R WR',
      'GF 63mm F2.8 R WR',
      'GF 80mm F1.7 R WR',
      'GF 110mm F2 R LM WR',
      'GF 32-64mm F4 R LM WR',
      'GF 45-100mm F4 R LM OIS WR',
      'GF 100-200mm F5.6 R LM OIS WR',
    ],
  },
  {
    name: 'SIGMA',
    korean: '시그마',
    website: 'https://www.sigma-global.com/',
    aliases: ['Sigma'],
    models: [
      '14mm F1.4 DG DN Art',
      '14-24mm F2.8 DG DN Art',
      '16-28mm F2.8 DG DN Contemporary',
      '20mm F1.4 DG DN Art',
      '24mm F1.4 DG DN Art',
      '24-70mm F2.8 DG DN Art',
      '24-70mm F2.8 DG DN II Art',
      '28-70mm F2.8 DG DN Contemporary',
      '28-45mm F1.8 DG DN Art',
      '35mm F1.2 DG DN Art',
      '35mm F1.4 DG DN Art',
      '50mm F1.2 DG DN Art',
      '50mm F1.4 DG DN Art',
      '65mm F2 DG DN Contemporary',
      '85mm F1.4 DG DN Art',
      '90mm F2.8 DG DN Contemporary',
      '105mm F2.8 DG DN Macro Art',
      '70-200mm F2.8 DG DN OS Sports',
      '100-400mm F5-6.3 DG DN OS Contemporary',
      '150-600mm F5-6.3 DG DN OS Sports',
      '60-600mm F4.5-6.3 DG DN OS Sports',
      '10-18mm F2.8 DC DN Contemporary',
      '16mm F1.4 DC DN Contemporary',
      '18-50mm F2.8 DC DN Contemporary',
      '23mm F1.4 DC DN Contemporary',
      '30mm F1.4 DC DN Contemporary',
      '56mm F1.4 DC DN Contemporary',
      '18-35mm F1.8 DC HSM Art',
      '50-100mm F1.8 DC HSM Art',
    ],
  },
  {
    name: 'TAMRON',
    korean: '탐론',
    website: 'https://www.tamron.com/',
    aliases: ['Tamron'],
    models: [
      '11-20mm F2.8 Di III-A RXD',
      '17-28mm F2.8 Di III RXD',
      '17-50mm F4 Di III VXD',
      '17-70mm F2.8 Di III-A VC RXD',
      '20-40mm F2.8 Di III VXD',
      '20mm F2.8 Di III OSD',
      '24mm F2.8 Di III OSD',
      '28-75mm F2.8 Di III RXD',
      '28-75mm F2.8 Di III VXD G2',
      '28-200mm F2.8-5.6 Di III RXD',
      '35mm F2.8 Di III OSD',
      '35-150mm F2-2.8 Di III VXD',
      '50-300mm F4.5-6.3 Di III VC VXD',
      '70-180mm F2.8 Di III VXD',
      '70-180mm F2.8 Di III VC VXD G2',
      '70-300mm F4.5-6.3 Di III RXD',
      '150-500mm F5-6.7 Di III VC VXD',
      '18-300mm F3.5-6.3 Di III-A VC VXD',
      'SP 90mm F2.8 Di Macro',
      'SP 35mm F1.4 Di USD',
      'SP 24-70mm F2.8 Di VC USD G2',
      'SP 70-200mm F2.8 Di VC USD G2',
    ],
  },
  {
    name: 'SAMYANG',
    korean: '삼양',
    website: 'https://www.lksamyang.com/',
    aliases: ['Samyang', 'Rokinon'],
    models: [
      'AF 14mm F2.8 FE',
      'AF 18mm F2.8 FE',
      'AF 24mm F1.8 FE',
      'AF 24mm F2.8 FE',
      'AF 35mm F1.4 FE II',
      'AF 35mm F1.8 FE',
      'AF 45mm F1.8 FE',
      'AF 50mm F1.4 FE II',
      'AF 75mm F1.8 FE',
      'AF 85mm F1.4 FE II',
      'AF 135mm F1.8 FE',
      'AF 24-70mm F2.8 FE',
      'AF 35-150mm F2-2.8 FE',
      'AF 12mm F2 E',
      'AF 12mm F2 X',
      'AF 75mm F1.8 X',
    ],
  },
  {
    name: 'LUMIX',
    korean: '파나소닉',
    website: 'https://www.panasonic.com/',
    aliases: ['Panasonic', 'Lumix'],
    models: [
      'Lumix S 18mm F1.8',
      'Lumix S 24mm F1.8',
      'Lumix S 35mm F1.8',
      'Lumix S 50mm F1.8',
      'Lumix S 85mm F1.8',
      'Lumix S 100mm F2.8 Macro',
      'Lumix S 20-60mm F3.5-5.6',
      'Lumix S 28-200mm F4-7.1 Macro OIS',
      'Lumix S Pro 16-35mm F4',
      'Lumix S Pro 24-70mm F2.8',
      'Lumix S Pro 50mm F1.4',
      'Lumix S Pro 70-200mm F2.8 OIS',
      'Lumix S Pro 70-200mm F4 OIS',
      'Lumix S 70-300mm F4.5-5.6 Macro OIS',
      'Lumix G 20mm F1.7 II',
      'Lumix G 25mm F1.7',
      'Lumix G 42.5mm F1.7',
      'Lumix G X 12-35mm F2.8',
      'Lumix G X 35-100mm F2.8',
      'Leica DG 9mm F1.7',
      'Leica DG 12mm F1.4',
      'Leica DG 15mm F1.7',
      'Leica DG 25mm F1.4 II',
      'Leica DG 42.5mm F1.2',
      'Leica DG 10-25mm F1.7',
      'Leica DG 25-50mm F1.7',
      'Leica DG 100-400mm F4-6.3',
    ],
  },
  {
    name: 'OM SYSTEM',
    korean: 'OM 시스템 · 올림푸스',
    website: 'https://explore.omsystem.com/',
    aliases: ['Olympus', 'OM System', 'Zuiko'],
    models: [
      'M.Zuiko 8mm F1.8 Fisheye Pro',
      'M.Zuiko 12mm F2',
      'M.Zuiko 17mm F1.2 Pro',
      'M.Zuiko 17mm F1.8',
      'M.Zuiko 25mm F1.2 Pro',
      'M.Zuiko 25mm F1.8',
      'M.Zuiko 30mm F3.5 Macro',
      'M.Zuiko 45mm F1.2 Pro',
      'M.Zuiko 45mm F1.8',
      'M.Zuiko 60mm F2.8 Macro',
      'M.Zuiko 75mm F1.8',
      'M.Zuiko 90mm F3.5 Macro IS Pro',
      'M.Zuiko 300mm F4 IS Pro',
      'M.Zuiko 7-14mm F2.8 Pro',
      'M.Zuiko 8-25mm F4 Pro',
      'M.Zuiko 12-40mm F2.8 Pro II',
      'M.Zuiko 12-45mm F4 Pro',
      'M.Zuiko 12-100mm F4 IS Pro',
      'M.Zuiko 40-150mm F2.8 Pro',
      'M.Zuiko 40-150mm F4 Pro',
      'M.Zuiko 100-400mm F5-6.3 IS',
      'M.Zuiko 150-400mm F4.5 TC IS Pro',
      'M.Zuiko 150-600mm F5-6.3 IS',
    ],
  },
  {
    name: 'LEICA',
    korean: '라이카',
    website: 'https://leica-camera.com/',
    aliases: ['Leica'],
    models: [
      'Summilux-M 21mm F1.4 ASPH',
      'Summilux-M 28mm F1.4 ASPH',
      'Summilux-M 35mm F1.4 ASPH',
      'Summilux-M 50mm F1.4 ASPH',
      'Summicron-M 28mm F2 ASPH',
      'Summicron-M 35mm F2 ASPH',
      'Summicron-M 50mm F2',
      'APO-Summicron-M 50mm F2 ASPH',
      'Noctilux-M 50mm F0.95 ASPH',
      'Noctilux-M 75mm F1.25 ASPH',
      'APO-Summicron-SL 35mm F2 ASPH',
      'APO-Summicron-SL 50mm F2 ASPH',
      'APO-Summicron-SL 90mm F2 ASPH',
      'Vario-Elmarit-SL 24-90mm F2.8-4',
      'Vario-Elmarit-SL 24-70mm F2.8',
      'APO-Vario-Elmarit-SL 90-280mm F2.8-4',
    ],
  },
  {
    name: 'ZEISS',
    korean: '자이스',
    website: 'https://www.zeiss.com/',
    aliases: ['Zeiss', 'Carl Zeiss'],
    models: [
      'Batis 18mm F2.8',
      'Batis 25mm F2',
      'Batis 40mm F2 CF',
      'Batis 85mm F1.8',
      'Batis 135mm F2.8',
      'Loxia 21mm F2.8',
      'Loxia 25mm F2.4',
      'Loxia 35mm F2',
      'Loxia 50mm F2',
      'Loxia 85mm F2.4',
      'Otus 28mm F1.4',
      'Otus 55mm F1.4',
      'Otus 85mm F1.4',
      'Otus 100mm F1.4',
      'Touit 12mm F2.8',
      'Touit 32mm F1.8',
      'Touit 50mm F2.8 Macro',
    ],
  },
  {
    name: 'PENTAX',
    korean: '펜탁스',
    website: 'https://www.ricoh-imaging.co.jp/english/',
    aliases: ['Pentax'],
    models: [
      'HD DA 15mm F4 Limited',
      'HD DA 21mm F3.2 Limited',
      'HD DA 35mm F2.8 Macro Limited',
      'HD DA 40mm F2.8 Limited',
      'HD DA 70mm F2.4 Limited',
      'HD FA 31mm F1.8 Limited',
      'HD FA 43mm F1.9 Limited',
      'HD FA 77mm F1.8 Limited',
      'HD D FA 21mm F2.4 Limited',
      'HD D FA 50mm F1.4 SDM AW',
      'HD D FA 85mm F1.4 SDM AW',
      'HD D FA 100mm F2.8 Macro',
      'HD D FA 15-30mm F2.8',
      'HD D FA 24-70mm F2.8',
      'HD D FA 70-200mm F2.8',
      'HD D FA 150-450mm F4.5-5.6',
      'HD DA 16-50mm F2.8 PLM AW',
    ],
  },
  {
    name: 'LAOWA',
    korean: '라오와',
    website: 'https://www.venuslens.net/',
    aliases: ['Laowa', 'Venus Optics'],
    models: [
      '4mm F2.8 Fisheye',
      '7.5mm F2 MFT',
      '9mm F2.8 Zero-D',
      '10mm F2.8 Zero-D FF',
      '12mm F2.8 Zero-D',
      '15mm F2 Zero-D',
      '15mm F4 Wide Angle Macro',
      '25mm F2.8 2.5-5X Ultra Macro',
      '58mm F2.8 2X Ultra Macro',
      '65mm F2.8 2X Ultra Macro',
      '85mm F5.6 2X Ultra Macro',
      '90mm F2.8 2X Ultra Macro',
      '100mm F2.8 2X Ultra Macro',
      '15mm F4.5 Zero-D Shift',
      '20mm F4 Zero-D Shift',
      '10-18mm F4.5-5.6 Zoom',
    ],
  },
  {
    name: 'VILTROX',
    korean: '빌트록스',
    website: 'https://viltrox.com/',
    aliases: ['Viltrox'],
    models: [
      'AF 13mm F1.4',
      'AF 16mm F1.8',
      'AF 20mm F2.8',
      'AF 23mm F1.4',
      'AF 24mm F1.8',
      'AF 27mm F1.2 Pro',
      'AF 28mm F4.5',
      'AF 33mm F1.4',
      'AF 35mm F1.8',
      'AF 40mm F2.5',
      'AF 50mm F1.8',
      'AF 56mm F1.4',
      'AF 56mm F1.7',
      'AF 75mm F1.2 Pro',
      'AF 85mm F1.8 II',
      'AF 135mm F1.8 LAB',
    ],
  },
  {
    name: 'Voigtländer',
    korean: '보이그랜더',
    website: 'https://www.voigtlaender.de/',
    aliases: ['Voigtländer', 'Voigtlander', 'Cosina'],
    models: [
      'Nokton 21mm F1.4',
      'Nokton 23mm F1.2',
      'Nokton 28mm F1.5',
      'Nokton 35mm F1.2',
      'Nokton 35mm F1.4',
      'Nokton 40mm F1.2',
      'Nokton 50mm F1',
      'Nokton 50mm F1.2',
      'Nokton 50mm F1.5',
      'Nokton 75mm F1.5',
      'APO-Lanthar 35mm F2',
      'APO-Lanthar 50mm F2',
      'APO-Lanthar 65mm F2 Macro',
      'APO-Lanthar 110mm F2.5 Macro',
    ],
  },
  {
    name: 'Hasselblad',
    korean: '핫셀블라드',
    website: 'https://www.hasselblad.com/',
    aliases: ['Hasselblad'],
    models: [
      'XCD 21mm F4',
      'XCD 25mm F2.5 V',
      'XCD 28mm F4 P',
      'XCD 30mm F3.5',
      'XCD 38mm F2.5 V',
      'XCD 45mm F3.5',
      'XCD 45mm F4 P',
      'XCD 55mm F2.5 V',
      'XCD 65mm F2.8',
      'XCD 80mm F1.9',
      'XCD 90mm F2.5 V',
      'XCD 120mm F3.5 Macro',
      'XCD 135mm F2.8',
      'XCD 35-75mm F3.5-4.5',
      'XCD 20-35mm F3.2-4.5 E',
    ],
  },
]

const WIKI =
  'https://en.wikipedia.org/w/api.php'

const WIKIDATA =
  'https://www.wikidata.org/w/api.php'

const filters = [
  '전체',
  '단렌즈',
  '줌렌즈',
  '광각',
  '표준',
  '망원',
  '매크로',
  '어안',
]

const compatibleCameras: Record<string, string[]> = {
  'Canon RF': [
    'Canon EOS R1',
    'Canon EOS R3',
    'Canon EOS R5',
    'Canon EOS R5 Mark II',
    'Canon EOS R6 Mark II',
    'Canon EOS R8',
    'Canon EOS R7',
    'Canon EOS R50',
  ],
  'Canon RF-S': [
    'Canon EOS R7',
    'Canon EOS R10',
    'Canon EOS R50',
    'Canon EOS R100',
  ],
  'Canon EF': [
    'Canon EOS 5D Mark IV',
    'Canon EOS 6D Mark II',
    'Canon EOS 90D',
    'Canon EOS 80D',
  ],
  'Canon EF-S': [
    'Canon EOS 90D',
    'Canon EOS 80D',
    'Canon EOS 850D',
    'Canon EOS 250D',
  ],
  'Canon EF-M': [
    'Canon EOS M50',
    'Canon EOS M6 Mark II',
    'Canon EOS M200',
  ],
  'Sony E': [
    'Sony A7 IV',
    'Sony A7R V',
    'Sony A7 III',
    'Sony A9 III',
    'Sony A1',
    'Sony A6700',
  ],
  'Sony E (APS-C)': [
    'Sony A6000',
    'Sony A6400',
    'Sony A6600',
    'Sony A6700',
    'Sony ZV-E10',
  ],
  'Nikon Z': [
    'Nikon Z9',
    'Nikon Z8',
    'Nikon Z7 II',
    'Nikon Z6 III',
    'Nikon Z5',
    'Nikon Zf',
  ],
  'Nikon Z DX': [
    'Nikon Z50',
    'Nikon Z50 II',
    'Nikon Z30',
    'Nikon Z fc',
  ],
  'Nikon F': [
    'Nikon D850',
    'Nikon D780',
    'Nikon D750',
    'Nikon D500',
    'Nikon D7500',
  ],
  'Fujifilm X': [
    'Fujifilm X-T5',
    'Fujifilm X-T4',
    'Fujifilm X-H2',
    'Fujifilm X-H2S',
    'Fujifilm X-S20',
    'Fujifilm X-T50',
  ],
  'Fujifilm G': [
    'Fujifilm GFX 100 II',
    'Fujifilm GFX 100S',
    'Fujifilm GFX 50S',
    'Fujifilm GFX 50R',
  ],
  'L Mount': [
    'Panasonic Lumix S5 II',
    'Panasonic Lumix S1',
    'Panasonic Lumix S9',
    'Leica SL2',
    'Leica SL3',
    'Sigma fp',
    'Sigma fp L',
  ],
  'Micro Four Thirds': [
    'OM System OM-1',
    'OM System OM-5',
    'Olympus E-M1 III',
    'Panasonic Lumix GH6',
    'Panasonic Lumix GH7',
    'Panasonic Lumix G9 II',
  ],
  'Leica M': [
    'Leica M8',
    'Leica M9',
    'Leica M10',
    'Leica M11',
  ],
  'Pentax K': [
    'Pentax K-1',
    'Pentax K-1 II',
    'Pentax K-3 III',
    'Pentax K-70',
    'Pentax KP',
  ],
  'Hasselblad X': [
    'Hasselblad X1D',
    'Hasselblad X1D II 50C',
    'Hasselblad X2D 100C',
    'Hasselblad 907X',
  ],
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/ä/g, 'a')
    .replace(/α/g, 'a')
    .replace(/[^a-z0-9가-힣]/g, '')
}

async function request(
  endpoint: string,
  params: Record<string, string>,
  signal?: AbortSignal
) {
  const query = new URLSearchParams({
    ...params,
    format: 'json',
    origin: '*',
  })

  const response = await fetch(
    `${endpoint}?${query.toString()}`,
    { signal }
  )

  if (!response.ok) {
    throw new Error('API 연결 실패')
  }

  const data = await response.json()

  if (data.error) {
    throw new Error(
      data.error.info || 'API 오류'
    )
  }

  return data
}

function getMount(
  brand: string,
  name: string
) {
  const text = name.toUpperCase()

  if (brand === 'Canon') {
    if (text.startsWith('RF-S')) return 'Canon RF-S'
    if (text.startsWith('RF')) return 'Canon RF'
    if (text.startsWith('EF-S')) return 'Canon EF-S'
    if (text.startsWith('EF-M')) return 'Canon EF-M'
    if (text.startsWith('EF')) return 'Canon EF'
  }

  if (brand === 'SONY') {
    if (text.startsWith('FE ')) return 'Sony E'
    if (text.startsWith('E ')) return 'Sony E (APS-C)'
  }

  if (brand === 'Nikon') {
    if (text.includes('Z DX')) return 'Nikon Z DX'
    if (text.includes('NIKKOR Z')) return 'Nikon Z'
    if (text.includes('AF-S')) return 'Nikon F'
  }

  if (brand === 'FUJIFILM') {
    if (text.startsWith('GF')) return 'Fujifilm G'
    if (/^(XF|XC)/.test(text)) return 'Fujifilm X'
  }

  if (brand === 'LUMIX') {
    if (text.includes('LUMIX S')) return 'L Mount'

    if (
      text.includes('LUMIX G') ||
      text.includes('LEICA DG')
    ) {
      return 'Micro Four Thirds'
    }
  }

  if (brand === 'OM SYSTEM') {
    return 'Micro Four Thirds'
  }

  if (brand === 'LEICA') {
    if (text.includes('-SL')) return 'L Mount'
    if (text.includes('-M')) return 'Leica M'
  }

  if (brand === 'PENTAX') return 'Pentax K'
  if (brand === 'Hasselblad') return 'Hasselblad X'

  if (brand === 'SAMYANG') {
    if (text.endsWith(' FE')) return 'Sony E'
    if (text.endsWith(' E')) return 'Sony E (APS-C)'
    if (text.endsWith(' X')) return 'Fujifilm X'
  }

  if (brand === 'ZEISS') {
    if (/BATIS|LOXIA/.test(text)) return 'Sony E'
  }

  return '마운트 버전 확인 필요'
}

function createLens(
  brand: Brand,
  name: string
): Lens {
  const focalMatch = name.match(
    /(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*mm/i
  )

  const apertureMatch = name.match(
    /f\s*\/?\s*(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?/i
  )

  const start = Number(focalMatch?.[1] || 0)
  const end = Number(
    focalMatch?.[2] || focalMatch?.[1] || 0
  )

  const kind = focalMatch
    ? focalMatch[2]
      ? '줌렌즈'
      : '단렌즈'
    : '종류 확인 필요'

  let category = '기타'

  if (/fisheye|어안/i.test(name)) {
    category = '어안'
  } else if (/macro|\bMC\b/i.test(name)) {
    category = '매크로'
  } else if (start > 0 && end <= 35) {
    category = '광각'
  } else if (start >= 70) {
    category = '망원'
  } else if (start > 0 && end >= 135) {
    category = '고배율 줌'
  } else if (start > 0) {
    category = '표준'
  }

  return {
    id: normalize(brand.name + name),
    name,
    brand: brand.name,
    mount: getMount(brand.name, name),
    focal: focalMatch
      ? focalMatch[1] +
        (focalMatch[2] ? '-' + focalMatch[2] : '') +
        'mm'
      : '정보 확인 필요',
    aperture: apertureMatch
      ? 'F' +
        apertureMatch[1] +
        (apertureMatch[2]
          ? '-' + apertureMatch[2]
          : '')
      : '정보 확인 필요',
    kind,
    category,
    image: '',
    description: '',
    url: '',
  }
}

function matchesBrand(
  brand: Brand,
  title: string
) {
  return brand.aliases.some(alias =>
    normalize(title).includes(normalize(alias))
  )
}

function modelMatches(
  lens: Lens,
  title: string
) {
  const parsed = title.match(
    /(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*mm/i
  )

  if (!parsed) return false

  const focal =
    parsed[1] +
    (parsed[2] ? '-' + parsed[2] : '') +
    'mm'

  if (normalize(focal) !== normalize(lens.focal)) {
    return false
  }

  const aperture = title.match(
    /f\s*\/?\s*(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?/i
  )

  if (!aperture) return false

  const value =
    'F' +
    aperture[1] +
    (aperture[2] ? '-' + aperture[2] : '')

  if (
    normalize(value) !== normalize(lens.aperture)
  ) {
    return false
  }

  const series = [
    'RF-S', 'RF', 'EF-S', 'EF-M', 'EF',
    'FE', 'XF', 'XC', 'GF', 'XCD',
  ]

  const modelSeries = series.find(item =>
    lens.name.toUpperCase().startsWith(item + ' ')
  )

  if (modelSeries) {
    const titleSeries = series.find(item =>
      new RegExp(
        '\\b' + item + '\\b',
        'i'
      ).test(title)
    )

    if (titleSeries !== modelSeries) return false
  }

  const modelVersion =
    lens.name.match(/\b(II|III|IV|G2)\b/i)?.[1] || ''

  const titleVersion =
    title.match(/\b(II|III|IV|G2)\b/i)?.[1] || ''

  if (
    modelVersion.toUpperCase() !==
    titleVersion.toUpperCase()
  ) {
    return false
  }

  return true
}

async function searchWikiLenses(
  brand: Brand,
  keyword: string,
  signal?: AbortSignal
) {
  const brandQuery = brand.aliases
    .map(alias => `"${alias}"`)
    .join(' OR ')

  const safeKeyword = keyword
    .replace(/["{}[\]]/g, ' ')
    .trim()

  const data = await request(
    WIKI,
    {
      action: 'query',
      generator: 'search',
      gsrsearch:
        `(${brandQuery}) ${safeKeyword} lens`,
      gsrnamespace: '0',
      gsrlimit: '35',
      prop: 'pageimages|extracts|info|pageprops',
      pithumbsize: '650',
      pilimit: 'max',
      exintro: '1',
      explaintext: '1',
      exsentences: '2',
      exlimit: 'max',
      inprop: 'url',
      formatversion: '2',
    },
    signal
  )

  return (data.query?.pages || []).filter(
    (page: any) =>
      page.pageid &&
      matchesBrand(brand, page.title) &&
      /\d+(?:\.\d+)?\s*mm/i.test(page.title) &&
      /lens/i.test(
        page.title + ' ' + (page.extract || '')
      ) &&
      !/list of|comparison of|lens mount/i.test(
        page.title
      )
  )
}

async function getLensWiki(
  brand: Brand,
  lens: Lens,
  signal?: AbortSignal
) {
  const pages = await searchWikiLenses(
    brand,
    `${lens.focal} ${lens.aperture} ${lens.name}`,
    signal
  )

  const page = pages.find((item: any) =>
    modelMatches(lens, item.title)
  )

  if (!page) return lens

  return {
    ...lens,
    pageId: page.pageid,
    image: page.thumbnail?.source || '',
    description: page.extract || '',
    url: page.fullurl || '',
  }
}

async function fetchCommonsImage(
  brand: Brand,
  lens: Lens,
  signal?: AbortSignal
) {
  const data = await request(
    'https://commons.wikimedia.org/w/api.php',
    {
      action: 'query',
      generator: 'search',
      gsrsearch:
        `${brand.aliases[0]} ${lens.name} lens`,
      gsrnamespace: '6',
      gsrlimit: '12',
      prop: 'imageinfo',
      iiprop: 'url',
      iiurlwidth: '650',
      formatversion: '2',
    },
    signal
  )

  const pages = data.query?.pages || []

  const page = pages.find((item: any) => {
    const title = item.title.replace(/_/g, ' ')

    return (
      matchesBrand(brand, title) &&
      modelMatches(lens, title) &&
      !/sample|taken with|photographed|test shot/i.test(
        title
      ) &&
      item.imageinfo?.[0]?.thumburl
    )
  })

  if (!page) return ''

  return page.imageinfo[0].thumburl
}

async function loadLensPreview(
  brand: Brand,
  lens: Lens,
  signal?: AbortSignal
) {
  let result = lens

  try {
    result = await getLensWiki(
      brand,
      lens,
      signal
    )
  } catch {
    if (signal?.aborted) return lens
  }

  if (!result.image) {
    try {
      const image = await fetchCommonsImage(
        brand,
        lens,
        signal
      )

      result = { ...result, image }
    } catch {
      // 사진이 없으면 기본 렌즈 카드 유지
    }
  }

  return result
}

async function fetchLensDetail(
  brand: Brand,
  lens: Lens,
  signal?: AbortSignal
): Promise<LensDetail> {
  const result: LensDetail = {
    image: lens.image,
    description: lens.description,
    url: lens.url,
    specs: [],
  }

  const updated = lens.pageId
    ? lens
    : await loadLensPreview(
        brand,
        lens,
        signal
      )

  result.image = updated.image
  result.description = updated.description
  result.url = updated.url

  if (!updated.pageId) return result

  const data = await request(
    WIKI,
    {
      action: 'query',
      pageids: String(updated.pageId),
      prop: 'extracts|pageprops|langlinks|info',
      exintro: '1',
      explaintext: '1',
      lllang: 'ko',
      lllimit: '1',
      inprop: 'url',
      formatversion: '2',
    },
    signal
  )

  const page = data.query?.pages?.[0]

  result.description =
    page?.extract || result.description

  const koreanTitle =
    page?.langlinks?.[0]?.title

  if (koreanTitle) {
    try {
      const korean = await request(
        'https://ko.wikipedia.org/w/api.php',
        {
          action: 'query',
          titles: koreanTitle,
          prop: 'extracts|info',
          exintro: '1',
          explaintext: '1',
          inprop: 'url',
          formatversion: '2',
        },
        signal
      )

      const koPage = korean.query?.pages?.[0]

      if (koPage?.extract) {
        result.description = koPage.extract
        result.url = koPage.fullurl || result.url
      }
    } catch {
      // 한국어 정보가 없으면 원문 유지
    }
  }

  const entityId =
    page?.pageprops?.wikibase_item

  if (!entityId) return result

  const entityData = await request(
    WIKIDATA,
    {
      action: 'wbgetentities',
      ids: entityId,
      props: 'claims',
    },
    signal
  )

  const claims =
    entityData.entities?.[entityId]?.claims || {}

  const properties = [
    ['출시일', 'P577'],
    ['무게', 'P2067'],
    ['길이', 'P2043'],
    ['직경', 'P2386'],
  ]

  for (const [label, property] of properties) {
    const statement = claims[property]?.find(
      (item: any) => item.rank !== 'deprecated'
    )

    const value =
      statement?.mainsnak?.datavalue?.value

    if (!value) continue

    if (value.time) {
      result.specs.push({
        label,
        value: value.time
          .replace(/^\+/, '')
          .split('T')[0],
      })

      continue
    }

    if (value.amount) {
      const unitId =
        value.unit?.split('/').pop()

      let unit = ''

      if (unitId) {
        try {
          const unitData = await request(
            WIKIDATA,
            {
              action: 'wbgetentities',
              ids: unitId,
              props: 'labels',
              languages: 'ko|en',
            },
            signal
          )

          unit =
            unitData.entities?.[unitId]
              ?.labels?.ko?.value ||
            unitData.entities?.[unitId]
              ?.labels?.en?.value ||
            ''
        } catch {
          continue
        }
      }

      if (unit) {
        result.specs.push({
          label,
          value: `${Number(value.amount)} ${unit}`,
        })
      }
    }
  }

  return result
}

function LensImage({
  src,
  name,
}: {
  src: string
  name: string
}) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (!src || failed) {
    return (
      <div className="pl-no-image">
        <svg
          viewBox="0 0 160 160"
          width="100"
          height="100"
        >
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="#14120e"
            stroke="#625039"
            strokeWidth="2"
          />
          <circle
            cx="80"
            cy="80"
            r="58"
            fill="#29251e"
            stroke="#b69865"
            strokeWidth="2"
          />
          <circle
            cx="80"
            cy="80"
            r="44"
            fill="#15191b"
            stroke="#504a3c"
            strokeWidth="6"
          />
          <circle
            cx="80"
            cy="80"
            r="29"
            fill="#263b3c"
            stroke="#7b735c"
            strokeWidth="2"
          />
          <circle
            cx="69"
            cy="65"
            r="9"
            fill="#e4d4aa"
            opacity=".25"
          />
          <circle
            cx="80"
            cy="80"
            r="13"
            fill="#0d1215"
          />
        </svg>

        <small>제품 사진 미등록</small>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

function getPurpose(lens: Lens) {
  if (lens.category === '매크로') {
    return '꽃 · 곤충 · 소품 · 접사'
  }

  if (lens.category === '어안') {
    return '독특한 원근감 · 건축 · 창작 사진'
  }

  if (lens.category === '광각') {
    return '풍경 · 건축 · 여행 · 실내'
  }

  if (lens.category === '망원') {
    return '인물 · 스포츠 · 야생동물'
  }

  if (lens.category === '고배율 줌') {
    return '여행 · 일상 · 다양한 거리의 피사체'
  }

  return '일상 · 인물 · 여행 · 스냅'
}

function LensPage(
  _props: {
    onMove: (menu: MenuId) => void
  }
) {
  const [brand, setBrand] =
    useState<Brand | null>(null)

  const [lenses, setLenses] =
    useState<Lens[]>([])

  const [selected, setSelected] =
    useState<Lens | null>(null)

  const [detail, setDetail] =
    useState<LensDetail | null>(null)

  const [brandQuery, setBrandQuery] =
    useState('')

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('전체')
  const [mount, setMount] = useState('전체')
  const [visibleCount, setVisibleCount] =
    useState(12)

  const [loading, setLoading] =
    useState(false)

  const [searching, setSearching] =
    useState(false)

  const [detailLoading, setDetailLoading] =
    useState(false)

  const [notice, setNotice] = useState('')
  const [detailError, setDetailError] =
    useState('')

  const [chosenMount, setChosenMount] =
    useState('')

  const [refresh, setRefresh] = useState(0)

  function scrollTop() {
    requestAnimationFrame(() => {
      document
        .querySelector('.pl-page')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    })
  }

  function selectBrand(item: Brand) {
    setBrand(item)
    setLenses(
      item.models.map(name =>
        createLens(item, name)
      )
    )

    setSelected(null)
    setDetail(null)
    setQuery('')
    setFilter('전체')
    setMount('전체')
    setVisibleCount(12)
    setNotice('')
    scrollTop()
  }

  function goBack() {
    if (selected) {
      setSelected(null)
      setDetail(null)
    } else {
      setBrand(null)
      setLenses([])
      setQuery('')
      setFilter('전체')
      setMount('전체')
    }

    setNotice('')
    scrollTop()
  }

  const filteredBrands = brands.filter(item =>
    normalize(
      item.name +
      item.korean +
      item.aliases.join(' ')
    ).includes(normalize(brandQuery))
  )

  const filteredLenses = lenses.filter(lens => {
    const text = normalize(
      lens.name +
      lens.brand +
      lens.mount +
      lens.focal +
      lens.aperture
    )

    const matchesQuery =
      text.includes(normalize(query))

    const matchesFilter =
      filter === '전체' ||
      lens.kind === filter ||
      lens.category === filter ||
      (
        filter === '망원' &&
        lens.category === '고배율 줌'
      )

    const matchesMount =
      mount === '전체' ||
      lens.mount === mount

    return (
      matchesQuery &&
      matchesFilter &&
      matchesMount
    )
  })

  const mounts = Array.from(
    new Set(lenses.map(lens => lens.mount))
  )

  const visibleLenses =
    filteredLenses.slice(0, visibleCount)

  const visibleIds = visibleLenses
    .map(lens => lens.id)
    .join('|')

  // 현재 화면의 렌즈 사진만 순차 조회
  useEffect(() => {
    if (!brand || selected) return

    const controller = new AbortController()

    const targets = visibleLenses.filter(
      lens => !lens.image
    )

    if (!targets.length) {
      setLoading(false)
      return
    }

    async function load() {
      setLoading(true)

      try {
        for (
          let index = 0;
          index < targets.length;
          index += 3
        ) {
          if (controller.signal.aborted) return

          const batch = targets.slice(
            index,
            index + 3
          )

          const results = await Promise.allSettled(
            batch.map(lens =>
              loadLensPreview(
                brand!,
                lens,
                controller.signal
              )
            )
          )

          if (controller.signal.aborted) return

          const updated = new Map<string, Lens>()

          results.forEach(result => {
            if (result.status === 'fulfilled') {
              updated.set(
                result.value.id,
                result.value
              )
            }
          })

          setLenses(old =>
            old.map(lens =>
              updated.get(lens.id) || lens
            )
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void load()

    return () => controller.abort()
  }, [brand, visibleIds, selected, refresh])

  // 기본 모델에 없는 렌즈 추가 검색
  useEffect(() => {
    if (!brand || query.trim().length < 2) {
      setSearching(false)
      return
    }

    const controller = new AbortController()

    const timer = window.setTimeout(
      async () => {
        setSearching(true)
        setNotice('')

        try {
          const pages = await searchWikiLenses(
            brand,
            query,
            controller.signal
          )

          if (controller.signal.aborted) return

          setLenses(old => {
            const merged = [...old]

            pages.forEach((page: any) => {
              const existing = merged.findIndex(
                lens =>
                  modelMatches(lens, page.title)
              )

              if (existing >= 0) {
                merged[existing] = {
                  ...merged[existing],
                  image:
                    page.thumbnail?.source ||
                    merged[existing].image,
                  description:
                    page.extract ||
                    merged[existing].description,
                  pageId: page.pageid,
                  url: page.fullurl || '',
                }
              } else {
                const lens = createLens(
                  brand,
                  page.title
                )

                merged.push({
                  ...lens,
                  mount: '마운트 버전 확인 필요',
                  image:
                    page.thumbnail?.source || '',
                  description: page.extract || '',
                  pageId: page.pageid,
                  url: page.fullurl || '',
                })
              }
            })

            return merged
          })
        } catch {
          if (!controller.signal.aborted) {
            setNotice(
              '추가 API 검색에 실패했습니다. 기본 렌즈 목록은 계속 이용할 수 있습니다.'
            )
          }
        } finally {
          if (!controller.signal.aborted) {
            setSearching(false)
          }
        }
      },
      700
    )

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [brand, query])

  // 렌즈 상세 정보
  useEffect(() => {
    if (!brand || !selected) return

    const controller = new AbortController()

    setDetail(null)
    setDetailError('')
    setDetailLoading(true)

    fetchLensDetail(
      brand,
      selected,
      controller.signal
    )
      .then(result => {
        if (!controller.signal.aborted) {
          setDetail(result)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setDetailError(
            '추가 상세 사양을 불러오지 못했습니다. 기본 정보와 공식 홈페이지를 확인해 주세요.'
          )
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setDetailLoading(false)
        }
      })

    return () => controller.abort()
  }, [brand, selected])

  const currentMount =
    selected?.mount === '마운트 버전 확인 필요'
      ? chosenMount
      : selected?.mount || ''

  const cameraList =
    compatibleCameras[currentMount] || []

  const googleSearch = (
    text: string
  ) =>
    'https://www.google.com/search?q=' +
    encodeURIComponent(text)

  const productName = selected
    ? `${selected.brand} ${selected.name}`
    : ''

  return (
    <section className="pl-page">
      <style>{`
        .pl-page {
          width:100%;
          min-width:0;
          padding:10px 0 40px;
          color:#f4eee1;
          line-height:1.6;
        }

        .pl-page * {
          box-sizing:border-box;
        }

        .pl-page h2,
        .pl-page h3,
        .pl-page p {
          margin:0;
          line-height:1.6;
        }

        .pl-page small {
          color:#b3a58d;
          line-height:1.6;
        }

        .pl-page button,
        .pl-page input,
        .pl-page select {
          font:inherit;
        }

        .pl-page button {
          cursor:pointer;
          border:1px solid #51442f;
          color:#e7d4ad;
          background:#252117;
          border-radius:9px;
          padding:12px 18px;
          line-height:1.5;
        }

        .pl-page button:hover {
          border-color:#d5ad6b;
          background:#352b1d;
        }

        .pl-page a {
          color:#e8c78d;
          text-decoration:none;
        }

        .pl-hero {
          padding:30px;
          border:1px solid #403829;
          border-radius:12px;
          background:linear-gradient(
            135deg,#302719,#17140f
          );
          margin-bottom:22px;
        }

        .pl-hero small {
          color:#d5ad6b;
          letter-spacing:3px;
          font-size:11px;
        }

        .pl-hero h2 {
          font-size:28px;
          margin:10px 0;
          color:#f5eddd;
        }

        .pl-hero p {
          color:#b3a58d;
          font-size:14px;
        }

        .pl-brand-grid {
          display:grid;
          grid-template-columns:
            repeat(4,minmax(0,1fr));
          gap:15px;
        }

        .pl-page .pl-brand {
          min-height:155px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          gap:10px;
          padding:20px 12px;
          background:linear-gradient(
            145deg,#292319,#191610
          );
          transition:transform .2s;
        }

        .pl-page .pl-brand:hover {
          transform:translateY(-3px);
          border-color:#d5ad6b;
        }

        .pl-brand-name {
          color:#ebd2a5;
          font-size:25px;
          font-weight:800;
          line-height:1.3;
          text-align:center;
        }

        .pl-search,
        .pl-select {
          border:1px solid #51442f;
          border-radius:10px;
          background:#211d15;
          color:#f4eee1;
          padding:14px 18px;
          outline:none;
          line-height:1.5;
        }

        .pl-search {
          display:block;
          width:100%;
          margin-bottom:18px;
        }

        .pl-search:focus,
        .pl-select:focus {
          border-color:#d5ad6b;
        }

        .pl-search::placeholder {
          color:#91836e;
        }

        .pl-toolbar {
          display:flex;
          align-items:center;
          flex-wrap:wrap;
          gap:10px;
          margin-bottom:18px;
        }

        .pl-page .pl-active {
          background:#d5ad6b;
          color:#1a160e;
          border-color:#d5ad6b;
          font-weight:700;
        }

        .pl-grid {
          display:grid;
          grid-template-columns:
            repeat(4,minmax(0,1fr));
          gap:16px;
          margin-top:20px;
        }

        .pl-page .pl-lens-card {
          display:flex;
          flex-direction:column;
          align-items:stretch;
          text-align:left;
          overflow:hidden;
          padding:0;
          background:#1e1a13;
          border:1px solid #403829;
          border-radius:12px;
          min-width:0;
        }

        .pl-page .pl-lens-card:hover {
          border-color:#d5ad6b;
        }

        .pl-image {
          width:100%;
          aspect-ratio:4/3;
          background:#e9e5dc;
          display:flex;
          align-items:center;
          justify-content:center;
          overflow:hidden;
        }

        .pl-image img {
          width:100%;
          height:100%;
          object-fit:contain;
          padding:14px;
        }

        .pl-no-image {
          width:100%;
          height:100%;
          min-height:150px;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          gap:12px;
          background:radial-gradient(
            circle,#393122,#1a1711
          );
        }

        .pl-card-info {
          display:flex;
          flex-direction:column;
          gap:10px;
          padding:17px;
          flex:1;
        }

        .pl-card-info h3 {
          font-size:16px;
          color:#f1e5d0;
          overflow-wrap:anywhere;
        }

        .pl-tag {
          display:inline-block;
          align-self:flex-start;
          padding:5px 9px;
          border-radius:6px;
          color:#e3c38b;
          background:#393020;
          font-size:11px;
          line-height:1.5;
        }

        .pl-tags {
          display:flex;
          flex-wrap:wrap;
          gap:6px;
        }

        .pl-mini-spec {
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:8px;
        }

        .pl-mini-spec div {
          display:flex;
          flex-direction:column;
          gap:4px;
          padding:10px;
          background:#292319;
          border-radius:6px;
          min-width:0;
        }

        .pl-mini-spec strong {
          color:#e8c78d;
          font-size:14px;
          overflow-wrap:anywhere;
          line-height:1.5;
        }

        .pl-mini-spec small {
          font-size:10px;
        }

        .pl-more {
          margin-top:auto;
          padding-top:8px;
          font-size:12px;
          color:#d5ad6b;
        }

        .pl-note {
          padding:16px;
          margin:14px 0;
          border:1px solid #4e412e;
          border-radius:9px;
          background:#292319;
          color:#d8c29b;
          font-size:13px;
          line-height:1.8;
        }

        .pl-detail {
          background:#1c1912;
          border:1px solid #403829;
          border-radius:12px;
          padding:26px;
          margin-bottom:18px;
        }

        .pl-detail-top {
          display:grid;
          grid-template-columns:
            minmax(0,1fr) minmax(0,1fr);
          gap:28px;
          align-items:start;
        }

        .pl-detail-image {
          aspect-ratio:4/3;
          min-height:300px;
          background:#e9e5dc;
          border-radius:10px;
          overflow:hidden;
          display:flex;
          align-items:center;
          justify-content:center;
        }

        .pl-detail-image img {
          width:100%;
          height:100%;
          object-fit:contain;
          padding:24px;
        }

        .pl-detail-info {
          display:flex;
          flex-direction:column;
          gap:16px;
          min-width:0;
        }

        .pl-detail-info h2 {
          font-size:30px;
          color:#f4ead6;
          line-height:1.4;
          overflow-wrap:anywhere;
        }

        .pl-detail-info p {
          color:#c8bba4;
          font-size:14px;
          line-height:1.9;
          white-space:pre-line;
        }

        .pl-detail h3 {
          color:#e9ca91;
          font-size:20px;
          margin-bottom:18px;
        }

        .pl-spec-grid {
          display:grid;
          grid-template-columns:
            repeat(3,minmax(0,1fr));
          gap:12px;
        }

        .pl-spec {
          padding:18px;
          background:#292319;
          border:1px solid #493d2a;
          border-radius:9px;
          display:flex;
          flex-direction:column;
          gap:10px;
          min-width:0;
        }

        .pl-spec strong {
          font-size:18px;
          color:#e8c78d;
          line-height:1.5;
          overflow-wrap:anywhere;
        }

        .pl-camera-list {
          display:grid;
          grid-template-columns:
            repeat(3,minmax(0,1fr));
          gap:12px;
          margin-top:18px;
        }

        .pl-camera-item {
          padding:18px;
          background:#292319;
          border:1px solid #493d2a;
          border-radius:9px;
          display:flex;
          flex-direction:column;
          gap:8px;
        }

        .pl-camera-item strong {
          color:#e8c78d;
          line-height:1.5;
        }

        .pl-camera-item small {
          font-size:12px;
        }

        .pl-link-grid {
          display:grid;
          grid-template-columns:
            repeat(3,minmax(0,1fr));
          gap:14px;
        }

        .pl-page .pl-link {
          display:flex;
          flex-direction:column;
          gap:12px;
          padding:22px;
          border:1px solid #51442f;
          border-radius:10px;
          background:#292319;
          color:#e8c78d;
        }

        .pl-page .pl-link:hover {
          background:#403321;
          border-color:#d5ad6b;
        }

        .pl-link strong {
          font-size:17px;
          line-height:1.5;
        }

        .pl-link span {
          font-size:13px;
          line-height:1.7;
          color:#b3a58d;
        }

        .pl-center {
          display:flex;
          justify-content:center;
          margin:24px 0;
        }

        @media(max-width:1200px) {
          .pl-grid,
          .pl-brand-grid {
            grid-template-columns:
              repeat(3,minmax(0,1fr));
          }
        }

        @media(max-width:850px) {
          .pl-grid,
          .pl-brand-grid,
          .pl-spec-grid,
          .pl-camera-list {
            grid-template-columns:
              repeat(2,minmax(0,1fr));
          }

          .pl-detail-top,
          .pl-link-grid {
            grid-template-columns:1fr;
          }
        }

        @media(max-width:500px) {
          .pl-hero,
          .pl-detail {
            padding:16px;
          }

          .pl-brand-name {
            font-size:18px;
          }

          .pl-page .pl-brand {
            min-height:125px;
          }

          .pl-card-info {
            padding:12px;
          }

          .pl-card-info h3 {
            font-size:14px;
          }

          .pl-detail-image {
            min-height:180px;
          }

          .pl-detail-info h2 {
            font-size:23px;
          }

          .pl-mini-spec {
            grid-template-columns:1fr;
          }
        }
      `}</style>

      {/* 브랜드 선택 화면 */}
      {!brand && (
        <>
          <div className="pl-hero">
            <small>LENS DATABASE</small>

            <h2>
              어떤 브랜드의 렌즈를 찾으시나요?
            </h2>

            <p>
              제조사와 렌즈 종류를 선택하여
              나에게 맞는 렌즈를 탐색하세요.
            </p>
          </div>

          <input
            className="pl-search"
            value={brandQuery}
            onChange={event =>
              setBrandQuery(event.target.value)
            }
            placeholder="브랜드 검색 · 캐논, 소니, 시그마..."
          />

          <div className="pl-toolbar">
            <small>
              총 {filteredBrands.length}개 브랜드
              · 기본 렌즈 모델{' '}
              {brands.reduce(
                (sum, item) =>
                  sum + item.models.length,
                0
              )}개
            </small>
          </div>

          <div className="pl-brand-grid">
            {filteredBrands.map(item => (
              <button
                className="pl-brand"
                key={item.name}
                onClick={() => selectBrand(item)}
              >
                <div className="pl-brand-name">
                  {item.name}
                </div>

                <small>{item.korean}</small>

                <span className="pl-tag">
                  {item.models.length}개 기본 모델
                </span>

                <small>렌즈 탐색 →</small>
              </button>
            ))}
          </div>

          {!filteredBrands.length && (
            <div className="pl-note">
              검색 결과가 없습니다.
            </div>
          )}
        </>
      )}

      {/* 렌즈 목록 화면 */}
      {brand && !selected && (
        <>
          <div className="pl-toolbar">
            <button onClick={goBack}>
              ← 브랜드 선택
            </button>

            <small>
              LENS DATABASE / {brand.name}
            </small>
          </div>

          <div className="pl-hero">
            <small>{brand.name}</small>

            <h2>{brand.korean} 렌즈</h2>

            <p>
              모델명, 초점거리, 조리개 및
              렌즈 마운트로 검색할 수 있습니다.
            </p>
          </div>

          <input
            className="pl-search"
            value={query}
            onChange={event => {
              setQuery(event.target.value)
              setVisibleCount(12)
            }}
            placeholder="모델명 검색 · 24-70mm, F2.8, RF..."
          />

          <div className="pl-toolbar">
            {filters.map(item => (
              <button
                key={item}
                className={
                  filter === item
                    ? 'pl-active'
                    : ''
                }
                onClick={() => {
                  setFilter(item)
                  setVisibleCount(12)
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="pl-toolbar">
            <select
              className="pl-select"
              value={mount}
              onChange={event => {
                setMount(event.target.value)
                setVisibleCount(12)
              }}
            >
              <option value="전체">
                전체 마운트
              </option>

              {mounts.map(item => (
                <option
                  value={item}
                  key={item}
                >
                  {item}
                </option>
              ))}
            </select>

            <small>
              검색 결과 {filteredLenses.length}개
            </small>

            <button
              onClick={() =>
                setRefresh(old => old + 1)
              }
            >
              ↻ 사진 API 새로고침
            </button>
          </div>

          {loading && (
            <div className="pl-note">
              공개 API에서 렌즈 사진을
              불러오고 있습니다...
            </div>
          )}

          {searching && (
            <div className="pl-note">
              추가 렌즈 모델을 검색하고 있습니다...
            </div>
          )}

          {notice && (
            <div className="pl-note">
              {notice}
            </div>
          )}

          <div className="pl-grid">
            {visibleLenses.map(lens => (
              <button
                className="pl-lens-card"
                key={lens.id}
                onClick={() => {
                  setSelected(lens)
                  setDetail(null)
                  setChosenMount('')
                  scrollTop()
                }}
              >
                <div className="pl-image">
                  <LensImage
                    src={lens.image}
                    name={lens.name}
                  />
                </div>

                <div className="pl-card-info">
                  <div className="pl-tags">
                    <span className="pl-tag">
                      {lens.kind}
                    </span>

                    <span className="pl-tag">
                      {lens.category}
                    </span>
                  </div>

                  <h3>{lens.name}</h3>

                  <small>{lens.mount}</small>

                  <div className="pl-mini-spec">
                    <div>
                      <small>초점거리</small>
                      <strong>{lens.focal}</strong>
                    </div>

                    <div>
                      <small>최대 조리개</small>
                      <strong>{lens.aperture}</strong>
                    </div>
                  </div>

                  <div className="pl-more">
                    상세 정보 보기 →
                  </div>
                </div>
              </button>
            ))}
          </div>

          {!searching &&
            !filteredLenses.length && (
              <div className="pl-note">
                검색 결과가 없습니다.
                모델명이나 필터를 변경해 주세요.
              </div>
            )}

          {filteredLenses.length > visibleCount && (
            <div className="pl-center">
              <button
                onClick={() =>
                  setVisibleCount(old => old + 12)
                }
              >
                렌즈 더 보기
                {' '}
                ({visibleCount}/
                {filteredLenses.length})
              </button>
            </div>
          )}
        </>
      )}

      {/* 렌즈 상세 정보 화면 */}
      {brand && selected && (
        <>
          <div className="pl-toolbar">
            <button onClick={goBack}>
              ← 렌즈 목록
            </button>

            <small>
              {brand.name} / {selected.name}
            </small>
          </div>

          <div className="pl-detail">
            <div className="pl-detail-top">
              <div className="pl-detail-image">
                <LensImage
                  src={
                    detail?.image ||
                    selected.image
                  }
                  name={selected.name}
                />
              </div>

              <div className="pl-detail-info">
                <small>{brand.name}</small>

                <h2>{selected.name}</h2>

                <div className="pl-tags">
                  <span className="pl-tag">
                    {selected.kind}
                  </span>

                  <span className="pl-tag">
                    {selected.category}
                  </span>
                </div>

                <p>
                  {detail?.description ||
                    selected.description ||
                    `${selected.focal} 초점거리와 ${selected.aperture} 최대 조리개를 가진 렌즈입니다. 제품별 세부 성능은 공식 사양을 확인하세요.`}
                </p>

                <small>
                  한국어 문서가 없는 경우
                  영문 설명이 표시될 수 있습니다.
                </small>
              </div>
            </div>
          </div>

          <div className="pl-detail">
            <h3>렌즈 주요 사양</h3>

            <div className="pl-spec-grid">
              {[
                ['제조사', selected.brand],
                ['초점거리', selected.focal],
                ['최대 조리개', selected.aperture],
                ['렌즈 종류', selected.kind],
                ['촬영 분류', selected.category],
                ['렌즈 마운트', selected.mount],
                ...(detail?.specs || []).map(
                  spec => [
                    spec.label,
                    spec.value,
                  ]
                ),
              ].map(([label, value], index) => (
                <div
                  className="pl-spec"
                  key={`${label}-${index}`}
                >
                  <small>{label}</small>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            {detailLoading && (
              <div className="pl-note">
                Wikidata에서 추가 사양을
                조회하고 있습니다...
              </div>
            )}

            {detailError && (
              <div className="pl-note">
                {detailError}
              </div>
            )}

            {!detailLoading &&
              !detail?.specs.length && (
                <div className="pl-note">
                  무게, 크기, 필터 구경 등의
                  추가 사양은 공개 API에
                  등록되어 있지 않을 수 있습니다.
                  공식 제품 정보를 확인하세요.
                </div>
              )}
          </div>

          <div className="pl-detail">
            <h3>이 렌즈로 어떤 사진을 찍을까요?</h3>

            <div className="pl-spec-grid">
              <div className="pl-spec">
                <small>추천 촬영 분야</small>

                <strong>
                  {getPurpose(selected)}
                </strong>
              </div>

              <div className="pl-spec">
                <small>촬영 방식</small>

                <strong>
                  {selected.kind === '단렌즈'
                    ? '고정 초점거리 활용'
                    : selected.kind === '줌렌즈'
                    ? '다양한 초점거리 활용'
                    : '제품 사양 확인'}
                </strong>
              </div>

              <div className="pl-spec">
                <small>조리개</small>

                <strong>
                  {selected.aperture}
                </strong>
              </div>
            </div>

            <div className="pl-note">
              추천 촬영 분야는 표기 초점거리를
              기준으로 한 일반적인 예시입니다.
              실제 화각은 카메라 센서 크기에
              따라 달라집니다.
            </div>
          </div>

          <div className="pl-detail">
            <h3>렌즈 마운트 및 호환 카메라</h3>

            <div className="pl-spec">
              <small>렌즈 마운트</small>

              <strong>{selected.mount}</strong>
            </div>

            {selected.mount ===
              '마운트 버전 확인 필요' && (
              <>
                <div className="pl-note">
                  이 렌즈는 판매되는 마운트
                  버전에 따라 호환 카메라가
                  달라질 수 있습니다.
                  실제 제품의 마운트를 확인한 후
                  아래에서 선택하세요.
                </div>

                <select
                  className="pl-select"
                  value={chosenMount}
                  onChange={event =>
                    setChosenMount(
                      event.target.value
                    )
                  }
                >
                  <option value="">
                    확인한 마운트 선택
                  </option>

                  {Object.keys(
                    compatibleCameras
                  ).map(item => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  ))}
                </select>
              </>
            )}

            {cameraList.length > 0 && (
              <div className="pl-camera-list">
                {cameraList.map(camera => (
                  <a
                    className="pl-camera-item"
                    key={camera}
                    href={googleSearch(
                      camera + ' official specifications'
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <small>
                      동일 마운트 계열
                    </small>

                    <strong>{camera}</strong>

                    <small>
                      카메라 정보 확인 ↗
                    </small>
                  </a>
                ))}
              </div>
            )}

            <div className="pl-note">
              위 목록은 마운트 계열을 기준으로
              제공하는 참고용 카메라 목록입니다.
              개별 렌즈의 완전한 호환을
              보장하지 않습니다.
              센서 규격, 자동초점, 전자접점,
              펌웨어 및 어댑터 지원 여부는
              제조사 공식 호환표에서 확인하세요.
            </div>
          </div>

          <div className="pl-detail">
            <h3>이 렌즈 더 알아보기</h3>

            <div className="pl-link-grid">
              <a
                className="pl-link"
                href={brand.website}
                target="_blank"
                rel="noreferrer"
              >
                <strong>
                  제조사 공식 홈페이지 ↗
                </strong>

                <span>
                  제품 설명 및 공식 렌즈
                  라인업 확인
                </span>
              </a>

              <a
                className="pl-link"
                href={googleSearch(
                  productName +
                  ' official specifications'
                )}
                target="_blank"
                rel="noreferrer"
              >
                <strong>
                  렌즈 상세 사양 ↗
                </strong>

                <span>
                  렌즈 구성, 무게, 필터 구경,
                  최단 촬영거리 확인
                </span>
              </a>

              <a
                className="pl-link"
                href={googleSearch(
                  productName +
                  ' sample photos'
                )}
                target="_blank"
                rel="noreferrer"
              >
                <strong>
                  실제 촬영 사진 ↗
                </strong>

                <span>
                  해당 렌즈로 촬영한
                  사진 예시 검색
                </span>
              </a>

              <a
                className="pl-link"
                href={
                  'https://www.youtube.com/results?search_query=' +
                  encodeURIComponent(
                    productName + ' 렌즈 리뷰'
                  )
                }
                target="_blank"
                rel="noreferrer"
              >
                <strong>
                  렌즈 영상 리뷰 ↗
                </strong>

                <span>
                  화질, 자동초점 및
                  실제 사용 후기 확인
                </span>
              </a>

              <a
                className="pl-link"
                href={
                  'https://search.naver.com/search.naver?query=' +
                  encodeURIComponent(
                    productName + ' 사용 후기'
                  )
                }
                target="_blank"
                rel="noreferrer"
              >
                <strong>
                  블로그 및 사용 후기 ↗
                </strong>

                <span>
                  국내 사진가들의
                  렌즈 활용 방법 검색
                </span>
              </a>

              <a
                className="pl-link"
                href={googleSearch(
                  productName +
                  ' camera compatibility'
                )}
                target="_blank"
                rel="noreferrer"
              >
                <strong>
                  카메라 호환성 확인 ↗
                </strong>

                <span>
                  렌즈 마운트 및
                  카메라별 지원 기능 확인
                </span>
              </a>

              {(detail?.url || selected.url) && (
                <a
                  className="pl-link"
                  href={
                    detail?.url ||
                    selected.url
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>
                    렌즈 백과사전 ↗
                  </strong>

                  <span>
                    API 정보의 원본 문서 확인
                  </span>
                </a>
              )}

              <a
                className="pl-link"
                href={
                  'https://commons.wikimedia.org/w/index.php?search=' +
                  encodeURIComponent(productName) +
                  '&title=Special:MediaSearch&type=image'
                }
                target="_blank"
                rel="noreferrer"
              >
                <strong>
                  제품 이미지 원본 검색 ↗
                </strong>

                <span>
                  Wikimedia 이미지 및
                  저작권 정보 확인
                </span>
              </a>
            </div>
          </div>
        </>
      )}

      <div className="pl-note">
        데이터 제공:
        {' '}
        <a
          href="https://www.wikipedia.org/"
          target="_blank"
          rel="noreferrer"
        >
          Wikipedia
        </a>

        {' · '}

        <a
          href="https://www.wikidata.org/"
          target="_blank"
          rel="noreferrer"
        >
          Wikidata
        </a>

        {' · '}

        <a
          href="https://commons.wikimedia.org/"
          target="_blank"
          rel="noreferrer"
        >
          Wikimedia Commons
        </a>

        <br />

        기본 모델 목록 및 모델명에서 추출한
        초점거리와 조리개 정보를 제공하며,
        제품 사진과 추가 상세 정보는
        공개 API를 통해 조회합니다.

        <br />

        제품별 사양과 호환성은
        제조사 공식 정보를 확인하세요.
      </div>
    </section>
  )
}

export default LensPage
export { brands as equipmentLensBrands }