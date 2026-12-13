
import { useEffect, useRef, useState } from 'react'
import { getPracticeImage } from '../practiceStorage'
import type { PracticeRecord } from '../types'

export default function PracticePreview({
  record,
}: {
  record: PracticeRecord
}) {
  const roadviewRef = useRef<HTMLDivElement>(null)
  const [imageUrl, setImageUrl] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    let objectUrl = ''
    let roadview: any
    let initHandler: (() => void) | undefined
    let kakao: any

    setError('')
    setImageUrl('')

    async function loadPreview() {
      try {
        if (record.source === 'mapillary') {
          const blob = await getPracticeImage(record.id)

          if (cancelled) return

          if (blob) {
            objectUrl = URL.createObjectURL(blob)
            setImageUrl(objectUrl)
          } else {
            setError('저장된 거리 사진이 없습니다.')
          }

          return
        }

        const key = import.meta.env.VITE_KAKAO_MAP_KEY

        if (!key) {
          throw new Error('카카오맵 인증키가 없습니다.')
        }

        if (!window.kakao?.maps) {
          await new Promise<void>((resolve, reject) => {
            const existing = document.querySelector(
              'script[data-kakao-maps]'
            )

            if (existing) {
              existing.addEventListener(
                'load',
                () => resolve(),
                { once: true }
              )
              existing.addEventListener(
                'error',
                () => reject(new Error('SDK 연결 실패')),
                { once: true }
              )
              return
            }

            const script = document.createElement('script')

            script.dataset.kakaoMaps = 'true'
            script.src =
              `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${key}&libraries=services&autoload=false`

            script.onload = () => resolve()
            script.onerror = () =>
              reject(new Error('카카오맵 연결 실패'))

            document.head.appendChild(script)
          })
        }

        await new Promise<void>((resolve) => {
          window.kakao.maps.load(resolve)
        })

        if (cancelled || !roadviewRef.current) return

        kakao = window.kakao

        const position = new kakao.maps.LatLng(
          record.latitude,
          record.longitude
        )

        roadview = new kakao.maps.Roadview(
          roadviewRef.current
        )

        initHandler = () => {
          if (cancelled) return

          roadview.setViewpoint({
            pan: record.heading,
            tilt: record.pitch,
            zoom: Math.round(record.zoom * 2),
          })
        }

        kakao.maps.event.addListener(
          roadview,
          'init',
          initHandler
        )

        if (record.panoId) {
          roadview.setPanoId(
            Number(record.panoId),
            position
          )
        } else {
          const client = new kakao.maps.RoadviewClient()

          client.getNearestPanoId(
            position,
            50,
            (panoId: number | null) => {
              if (cancelled) return

              if (panoId) {
                roadview.setPanoId(panoId, position)
              } else {
                setError('로드뷰를 찾을 수 없습니다.')
              }
            }
          )
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : '미리보기 연결 실패'
          )
        }
      }
    }

    void loadPreview()

    return () => {
      cancelled = true

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }

      if (roadview && kakao && initHandler) {
        kakao.maps.event.removeListener(
          roadview,
          'init',
          initHandler
        )
      }

      if (roadviewRef.current) {
        roadviewRef.current.replaceChildren()
      }
    }
  }, [record])

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '160px',
        overflow: 'hidden',
        background: '#222019',
      }}
    >
      {record.source === 'kakao-roadview' && (
        <div
          ref={roadviewRef}
          style={{
            width: '100%',
            height: '100%',
            minHeight: '160px',
          }}
        />
      )}

      {imageUrl && (
        <img
          src={imageUrl}
          alt={record.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      )}

      {error && (
        <div
          style={{
            padding: '20px',
            color: '#d4b574',
            textAlign: 'center',
          }}
        >
          {error}
        </div>
      )}
    </div>
  )
}
