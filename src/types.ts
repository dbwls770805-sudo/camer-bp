export type PracticeRecord = {
  id: string
  title: string
  placeName: string
  date: string
  capturedAt: string
  source: 'kakao-roadview' | 'mapillary'
  latitude: number
  longitude: number
  heading: number
  pitch: number
  zoom: number
  previewUrl?: string
  previewStored?: boolean
  panoId?: string
  imageId?: string
}
