

import { useEffect, useState } from 'react'
import PracticePreview from '../components/PracticePreview'
import { getPracticeImage } from '../practiceStorage'
import type { PracticeRecord } from '../types'

type RealRecord = {
  id: string
  title: string
  date: string
  capturedAt: string
  width: number
  height: number
}

type Filter = 'all' | 'real' | 'virtual'

const STORAGE_KEY = 'photoshoot-real-captures'

function readRealRecords(): RealRecord[] {
  try {
    const data = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

function RealPhoto({
  record,
}: {
  record: RealRecord
}) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    let objectUrl = ''

    async function loadPhoto() {
      try {
        const blob = await getPracticeImage(
          `real-${record.id}`
        )

        if (cancelled) return

        if (!blob) {
          setError('사진 원본을 찾을 수 없습니다.')
          return
        }

        objectUrl = URL.createObjectURL(blob)
        setUrl(objectUrl)
      } catch {
        if (!cancelled) {
          setError('사진 불러오기 실패')
        }
      }
    }

    void loadPhoto()

    return () => {
      cancelled = true

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [record.id])

  return (
    <>
      <div className="archive-preview">
        {url ? (
          <img
            src={url}
            alt={record.title}
          />
        ) : (
          <div className="archive-loading">
            {error || '사진 불러오는 중...'}
          </div>
        )}

        <span className="archive-tag">
          REAL CAMERA
        </span>
      </div>

      <div className="archive-info">
        <strong>{record.title}</strong>

        <small>{record.date}</small>

        <span>
          해상도 {record.width} × {record.height}
        </span>

        {url && (
          <a
            className="archive-button"
            href={url}
            download={`PhotoShoot-${record.id}.jpg`}
          >
            사진 다운로드
          </a>
        )}
      </div>
    </>
  )
}

function RecentPage({
  records,
}: {
  records: PracticeRecord[]
}) {
  const [filter, setFilter] =
    useState<Filter>('all')

  const [realRecords, setRealRecords] =
    useState<RealRecord[]>(readRealRecords)

  useEffect(() => {
    function refresh() {
      setRealRecords(readRealRecords())
    }

    refresh()

    const timer = window.setInterval(
      refresh,
      1000
    )

    window.addEventListener('focus', refresh)
    window.addEventListener('storage', refresh)

    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const items = [
    ...realRecords.map(record => ({
      kind: 'real' as const,
      record,
      time: new Date(record.capturedAt).getTime() || 0,
    })),

    ...records.map(record => ({
      kind: 'virtual' as const,
      record,
      time: new Date(
        record.capturedAt || record.date
      ).getTime() || 0,
    })),
  ]
    .filter(
      item => filter === 'all' || item.kind === filter
    )
    .sort((a, b) => b.time - a.time)

  return (
    <section className="archive-page">

      <style>{`
        .archive-page {
          width: 100%;
          min-width: 0;
          color: #f5eddf;
          padding-bottom: 40px;
        }

        .archive-page * {
          box-sizing: border-box;
        }

        .archive-banner {
          padding: 36px;
          margin-bottom: 22px;
          border: 1px solid #51442f;
          border-radius: 15px;
          background: linear-gradient(
            125deg,
            #3a3020,
            #191712
          );
        }

        .archive-banner small {
          color: #c9a76b;
          font-size: 11px;
          letter-spacing: 4px;
        }

        .archive-banner h2 {
          font-size: clamp(24px, 3vw, 34px);
          color: #fff2de;
          font-weight: 500;
          margin: 18px 0 12px;
        }

        .archive-banner p {
          color: #b7aa95;
          line-height: 1.8;
        }

        .archive-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 24px;
        }

        .archive-stat {
          padding: 22px;
          background: #1e1b15;
          border: 1px solid #493e2d;
          border-radius: 12px;
        }

        .archive-stat span {
          display: block;
          color: #b9ad98;
          font-size: 13px;
          margin-bottom: 10px;
        }

        .archive-stat strong {
          color: #d4b477;
          font-size: 30px;
        }

        .archive-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 24px;
        }

        .archive-button {
          display: inline-block;
          padding: 12px 18px;
          border: 1px solid #695638;
          border-radius: 8px;
          background: #292319;
          color: #e4c68c;
          font-size: 13px;
          text-decoration: none;
          text-align: center;
          cursor: pointer;
        }

        .archive-button:hover {
          background: #423522;
        }

        .archive-button.selected {
          background: #c9a76b;
          color: #18140e;
          font-weight: 700;
        }

        .archive-grid {
          display: grid;
          grid-template-columns: repeat(
            auto-fill,
            minmax(min(100%, 300px), 1fr)
          );
          gap: 20px;
        }

        .archive-card {
          min-width: 0;
          overflow: hidden;
          border: 1px solid #493e2d;
          border-radius: 14px;
          background: #1c1913;
        }

        .archive-preview {
          position: relative;
          width: 100%;
          height: 250px;
          overflow: hidden;
          background: #10100e;
        }

        .archive-preview img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .archive-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 1000;
          background: rgba(0, 0, 0, .75);
          color: #e0bf82;
          border-radius: 20px;
          padding: 8px 12px;
          font-size: 10px;
          letter-spacing: 1px;
          pointer-events: none;
        }

        .archive-info {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 20px;
        }

        .archive-info strong {
          color: #fff1dc;
          font-size: 17px;
        }

        .archive-info small,
        .archive-info span {
          color: #b7aa95;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .archive-empty {
          padding: 65px 20px;
          border: 1px dashed #645235;
          border-radius: 12px;
          text-align: center;
          background: #1b1812;
          color: #c3b69f;
        }

        .archive-loading {
          display: grid;
          place-items: center;
          height: 100%;
          color: #c9a76b;
          font-size: 13px;
        }

        @media (max-width: 600px) {
          .archive-banner {
            padding: 24px;
          }

          .archive-stat {
            padding: 14px;
          }

          .archive-stat strong {
            font-size: 24px;
          }

          .archive-stat span {
            font-size: 11px;
          }
        }
      `}</style>

      <div className="archive-banner">
        <small>PHOTO ARCHIVE</small>

        <h2>당신의 순간을 기록합니다.</h2>

        <p>
          실제 촬영과 가상 촬영 사진을
          한곳에서 확인하세요.
        </p>
      </div>

      <div className="archive-stats">

        <div className="archive-stat">
          <span>전체 촬영</span>
          <strong>
            {realRecords.length + records.length}
          </strong>
        </div>

        <div className="archive-stat">
          <span>실제 촬영</span>
          <strong>{realRecords.length}</strong>
        </div>

        <div className="archive-stat">
          <span>가상 촬영</span>
          <strong>{records.length}</strong>
        </div>

      </div>

      <div className="archive-filters">

        <button
          className={
            `archive-button ${
              filter === 'all' ? 'selected' : ''
            }`
          }
          onClick={() => setFilter('all')}
        >
          전체 사진
        </button>

        <button
          className={
            `archive-button ${
              filter === 'real' ? 'selected' : ''
            }`
          }
          onClick={() => setFilter('real')}
        >
          실제 촬영
        </button>

        <button
          className={
            `archive-button ${
              filter === 'virtual' ? 'selected' : ''
            }`
          }
          onClick={() => setFilter('virtual')}
        >
          가상 촬영
        </button>

        <button
          className="archive-button"
          onClick={() => {
            setRealRecords(readRealRecords())
          }}
        >
          ↻ 새로고침
        </button>

      </div>

      {items.length === 0 ? (
        <div className="archive-empty">
          아직 촬영한 사진이 없습니다.
          <br />
          카메라를 실행하여 사진을 찍어 보세요.
        </div>
      ) : (
        <div className="archive-grid">

          {items.map(item => {
            if (item.kind === 'real') {
              return (
                <article
                  className="archive-card"
                  key={`real-${item.record.id}`}
                >
                  <RealPhoto record={item.record} />
                </article>
              )
            }

            const record = item.record

            return (
              <article
                className="archive-card"
                key={`virtual-${record.id}`}
              >
                <div className="archive-preview">

                  <PracticePreview record={record} />

                  <span className="archive-tag">
                    {record.source === 'kakao-roadview'
                      ? 'KAKAO ROADVIEW'
                      : 'MAPILLARY'}
                  </span>

                </div>

                <div className="archive-info">

                  <strong>{record.title}</strong>

                  <small>{record.date}</small>

                  <span>가상 촬영 기록</span>

                  <span>
                    GPS {record.latitude.toFixed(5)},
                    {' '}
                    {record.longitude.toFixed(5)}
                  </span>

                  <span>
                    방향 {Math.round(record.heading)}° ·
                    상하 {Math.round(record.pitch)}° ·
                    확대 {record.zoom.toFixed(1)}배
                  </span>

                  {record.panoId && (
                    <span>PANO {record.panoId}</span>
                  )}

                  {record.imageId && (
                    <span>IMAGE {record.imageId}</span>
                  )}

                </div>
              </article>
            )
          })}

        </div>
      )}

    </section>
  )
}

export default RecentPage
