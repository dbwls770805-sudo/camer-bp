

import { useEffect, useRef, useState } from 'react'
import { savePracticeImage } from '../practiceStorage'
import type { MenuId } from '../App'

type Props = {
  onMove: (menu: MenuId) => void
}

type RealRecord = {
  id: string
  title: string
  date: string
  capturedAt: string
  width: number
  height: number
}

const STORAGE_KEY = 'photoshoot-real-captures'

function ShootPage({ onMove }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const [active, setActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [grid, setGrid] = useState(true)
  const [photo, setPhoto] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const [facing, setFacing] =
    useState<'user' | 'environment'>('environment')

  useEffect(() => {
    if (!active) return

    let cancelled = false
    let currentStream: MediaStream | null = null

    async function connectCamera() {
      setLoading(true)
      setError('')

      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(
            'HTTPS 또는 localhost에서 실행해 주세요.'
          )
        }

        const stream =
          await navigator.mediaDevices.getUserMedia({
            audio: false,
            video: {
              facingMode: { ideal: facing },
              width: { ideal: 1920 },
              height: { ideal: 1080 },
            },
          })

        if (cancelled) {
          stream.getTracks().forEach(t => t.stop())
          return
        }

        currentStream = stream
        streamRef.current = stream

        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play()
        }
      } catch (err) {
        if (cancelled) return

        currentStream?.getTracks().forEach(t => t.stop())

        setError(
          err instanceof DOMException &&
          err.name === 'NotAllowedError'
            ? '카메라 접근 권한을 허용해 주세요.'
            : err instanceof Error
              ? err.message
              : '카메라 연결에 실패했습니다.'
        )

        setActive(false)
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void connectCamera()

    return () => {
      cancelled = true

      currentStream?.getTracks().forEach(t => {
        t.stop()
      })

      streamRef.current = null
    }
  }, [active, facing])

  function startCamera() {
    setPhoto('')
    setError('')
    setSaved(false)
    setLoading(true)
    setActive(true)
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach(t => {
      t.stop()
    })

    streamRef.current = null
    setActive(false)
    setLoading(false)
  }

  async function capturePhoto() {
    if (saving) return

    const video = videoRef.current

    if (!video || !video.videoWidth) {
      setError('카메라가 아직 준비되지 않았습니다.')
      return
    }

    const canvas = document.createElement('canvas')

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const context = canvas.getContext('2d')

    if (!context) {
      setError('사진을 생성하지 못했습니다.')
      return
    }

    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height
    )

    const image = canvas.toDataURL('image/jpeg', 0.95)

    setPhoto(image)
    setSaved(false)
    setSaving(true)
    setError('')

    stopCamera()

    try {
      const blob = await new Promise<Blob>(
        (resolve, reject) => {
          canvas.toBlob(
            result => {
              if (result) {
                resolve(result)
              } else {
                reject(new Error('사진 변환 실패'))
              }
            },
            'image/jpeg',
            0.95
          )
        }
      )

      const id = crypto.randomUUID()
      const now = new Date()

      const record: RealRecord = {
        id,
        title: '실제 카메라 촬영',
        date: now.toLocaleString('ko-KR'),
        capturedAt: now.toISOString(),
        width: canvas.width,
        height: canvas.height,
      }

      let previous: RealRecord[] = []

      try {
        const stored = JSON.parse(
          localStorage.getItem(STORAGE_KEY) || '[]'
        )

        if (Array.isArray(stored)) {
          previous = stored
        }
      } catch {
        previous = []
      }

      await savePracticeImage(`real-${id}`, blob)

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([record, ...previous])
      )

      setSaved(true)
    } catch (err) {
      console.error(err)

      setError(
        '최근 촬영 자동 저장에 실패했습니다. 사진 다운로드는 가능합니다.'
      )
    } finally {
      setSaving(false)
    }
  }

  function savePhoto() {
    if (!photo) return

    const link = document.createElement('a')

    link.href = photo
    link.download = `PhotoShoot-${Date.now()}.jpg`

    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <div className="real-camera-page">
      <style>{`
        .real-camera-page {
          width: 100%;
          min-width: 0;
          color: #f5eddf;
          padding-bottom: 40px;
        }

        .real-camera-page * {
          box-sizing: border-box;
        }

        .rc-label {
          color: #c9a76b;
          font-size: 11px;
          letter-spacing: 3px;
        }

        .rc-welcome {
          min-height: 450px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 35px;
          border: 1px solid #514633;
          border-radius: 16px;
          background: linear-gradient(
            135deg,
            #2b2419,
            #161612
          );
        }

        .rc-welcome h2 {
          color: #fff7e9;
          font-size: clamp(23px, 3vw, 34px);
          font-weight: 500;
          margin: 24px 0 12px;
        }

        .rc-welcome p {
          color: #b8ae9d;
          font-size: 14px;
          line-height: 1.8;
        }

        .rc-camera-icon {
          width: 95px;
          height: 95px;
          color: #d2b479;
          margin-bottom: 24px;
        }

        .rc-button {
          border: 1px solid #76613d;
          background: #292218;
          color: #e6c78e;
          border-radius: 10px;
          padding: 13px 22px;
          font-size: 14px;
          cursor: pointer;
        }

        .rc-button:hover {
          background: #493a24;
        }

        .rc-button:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        .rc-primary {
          background: #c9a76b;
          color: #18140e;
          font-weight: 700;
        }

        .rc-primary:hover {
          background: #e0c38b;
        }

        .rc-start {
          margin-top: 24px;
          min-width: 210px;
          padding: 17px 28px;
        }

        .rc-viewer {
          max-width: 1100px;
          margin: 0 auto;
          border: 1px solid #494133;
          border-radius: 16px;
          background: #0a0a0a;
          overflow: hidden;
        }

        .rc-toolbar {
          padding: 16px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          background: #1b1915;
        }

        .rc-live {
          color: #d4b477;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .rc-live-dot {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ed5858;
          margin-right: 8px;
        }

        .rc-screen {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          background: #000;
          overflow: hidden;
        }

        .rc-screen video {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .rc-grid {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .rc-grid span {
          position: absolute;
          background: rgba(255,255,255,.35);
        }

        .rc-focus {
          position: absolute;
          width: 45px;
          height: 45px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 1px solid #d4b477;
          pointer-events: none;
        }

        .rc-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 25px;
          padding: 25px 15px;
          background: #161513;
        }

        .rc-shutter {
          width: 78px;
          height: 78px;
          padding: 6px;
          border: 3px solid #fff;
          background: transparent;
          border-radius: 50%;
          cursor: pointer;
        }

        .rc-shutter span {
          display: block;
          width: 100%;
          height: 100%;
          background: #fff;
          border-radius: 50%;
        }

        .rc-shutter:active {
          transform: scale(.9);
        }

        .rc-shutter:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        .rc-photo {
          width: 100%;
          max-height: 75vh;
          display: block;
          object-fit: contain;
          background: #000;
        }

        .rc-loading {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #d4b477;
          background: #000b;
        }

        .rc-error {
          padding: 16px;
          margin-bottom: 18px;
          border: 1px solid #87583e;
          border-radius: 10px;
          background: #39251c;
          color: #efc3a5;
          line-height: 1.8;
        }

        .rc-saved {
          margin: 15px;
          padding: 16px;
          text-align: center;
          border: 1px solid #4f6950;
          background: #1d2b20;
          color: #b6d8b7;
          border-radius: 10px;
          font-size: 14px;
          line-height: 1.8;
        }

        .rc-saving {
          padding: 16px;
          text-align: center;
          color: #d4b477;
          font-size: 14px;
        }

        @media (max-width: 600px) {
          .rc-welcome {
            min-height: 380px;
            padding: 24px;
          }

          .rc-screen {
            aspect-ratio: 3 / 4;
          }

          .rc-controls {
            gap: 12px;
          }

          .rc-button {
            padding: 11px 14px;
            font-size: 12px;
          }

          .rc-shutter {
            width: 65px;
            height: 65px;
          }
        }
      `}</style>

      {error && (
        <div className="rc-error">
          {error}
        </div>
      )}

      {!active && !photo && (
        <section className="rc-welcome">

          <svg
            className="rc-camera-icon"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="
              M10 30
              H30
              L38 18
              H62
              L70 30
              H90
              V80
              H10
              Z
            " />

            <circle cx="50" cy="55" r="18" />
            <circle cx="50" cy="55" r="11" />
            <circle cx="79" cy="39" r="3" />
          </svg>

          <div className="rc-label">
            PHOTO SHOOT · LIVE CAMERA
          </div>

          <h2>
            카메라를 실행하시겠습니까?
          </h2>

          <p>
            기기의 실제 카메라를 연결합니다.
            <br />
            당신의 일상과 순간을 사진으로 기록하세요.
          </p>

          <button
            type="button"
            className="rc-button rc-primary rc-start"
            onClick={startCamera}
          >
            카메라 실행
          </button>

          <p style={{ marginTop: 20, fontSize: 12 }}>
            카메라 접근 권한을 허용해 주세요.
            <br />
            촬영한 사진은 최근 촬영에 자동 저장됩니다.
          </p>

        </section>
      )}

      {active && (
        <section className="rc-viewer">

          <div className="rc-toolbar">

            <div className="rc-live">
              <span className="rc-live-dot" />

              LIVE · {
                facing === 'environment'
                  ? '후면 카메라 모드'
                  : '전면 카메라 모드'
              }
            </div>

            <button
              type="button"
              className="rc-button"
              onClick={stopCamera}
            >
              카메라 종료 ✕
            </button>

          </div>

          <div className="rc-screen">

            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
            />

            {grid && (
              <div className="rc-grid">

                <span style={{
                  left: '33.333%',
                  top: 0,
                  bottom: 0,
                  width: 1,
                }} />

                <span style={{
                  left: '66.666%',
                  top: 0,
                  bottom: 0,
                  width: 1,
                }} />

                <span style={{
                  top: '33.333%',
                  left: 0,
                  right: 0,
                  height: 1,
                }} />

                <span style={{
                  top: '66.666%',
                  left: 0,
                  right: 0,
                  height: 1,
                }} />

              </div>
            )}

            <div className="rc-focus" />

            {loading && (
              <div className="rc-loading">
                카메라 연결 중...
              </div>
            )}

          </div>

          <div className="rc-controls">

            <button
              type="button"
              className="rc-button"
              onClick={() => setGrid(v => !v)}
            >
              격자선 {grid ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              className="rc-shutter"
              disabled={loading || saving}
              onClick={capturePhoto}
              aria-label="사진 촬영"
            >
              <span />
            </button>

            <button
              type="button"
              className="rc-button"
              disabled={loading}
              onClick={() => {
                setLoading(true)

                setFacing(v =>
                  v === 'environment'
                    ? 'user'
                    : 'environment'
                )
              }}
            >
              ↻ 카메라 전환
            </button>

          </div>

        </section>
      )}

      {photo && (
        <section className="rc-viewer">

          <div className="rc-toolbar">

            <div className="rc-label">
              CAPTURED PHOTO
            </div>

            <button
              type="button"
              className="rc-button"
              disabled={saving}
              onClick={() => {
                setPhoto('')
                setSaved(false)
                setError('')
              }}
            >
              촬영 종료 ✕
            </button>

          </div>

          <img
            src={photo}
            alt="촬영한 사진"
            className="rc-photo"
          />

          {saving && (
            <div className="rc-saving">
              최근 촬영에 사진을 저장하고 있습니다...
            </div>
          )}

          {saved && (
            <div className="rc-saved">
              ✓ 최근 촬영에 사진이 저장되었습니다.
              <br />
              최근 촬영 메뉴에서 확인할 수 있습니다.
            </div>
          )}

          <div className="rc-controls">

            <button
              type="button"
              className="rc-button"
              disabled={saving}
              onClick={startCamera}
            >
              다시 촬영
            </button>

            <button
              type="button"
              className="rc-button"
              onClick={savePhoto}
            >
              ↓ 사진 다운로드
            </button>

            <button
              type="button"
              className="rc-button rc-primary"
              disabled={saving}
              onClick={() => {
                stopCamera()
                onMove('recent')
              }}
            >
              최근 촬영으로 이동 →
            </button>

          </div>

        </section>
      )}

    </div>
  )
}

export default ShootPage
