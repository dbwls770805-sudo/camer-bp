

import { useEffect, useState } from 'react'
import { savePracticeImage } from './practiceStorage'
import type { PracticeRecord } from './types'

import Sidebar from './components/Sidebar.tsx'
import Header from './components/Header.tsx'

import DashboardPage from './pages/DashboardPage.tsx'
import ShootPage from './pages/ShootPage.tsx'
import PracticePage from './pages/PracticePage.tsx'
import SpotsPage from './pages/SpotsPage.tsx'
import WeatherPage from './pages/WeatherPage.tsx'
import RecentPage from './pages/RecentPage.tsx'
import CameraPage from './pages/CameraPage.tsx'
import LensPage from './pages/LensPage.tsx'
import FilmCameraPage from './pages/FilmCameraPage.tsx'
import FilmPage from './pages/FilmPage.tsx'
import ComparePage from './pages/ComparePage.tsx'
import LearningPage from './pages/LearningPage.tsx'
import GearPage from './pages/GearPage.tsx'
import SettingsPage from './pages/SettingsPage.tsx'
import EquipmentGuidePage from './pages/EquipmentGuidePage'

import './index.css'

export type MenuId =
  | 'dashboard'
  | 'shoot'
  | 'practice'
  | 'spots'
  | 'weather'
  | 'recent'
  | 'camera'
  | 'lens'
  | 'film-camera'
  | 'film'
  | 'compare'
  | 'learning'
  | 'gear'
  | 'settings'
  | 'my-equipment'
  | 'compatible-lenses'
  | 'recommended-lenses'
  | 'camera-guide'

const titles: Record<
  MenuId,
  {
    eyebrow: string
    title: string
  }
> = {
  dashboard: {
    eyebrow: 'Camera companion',
    title: '오늘의 촬영 준비',
  },

  shoot: {
    eyebrow: 'Live camera',
    title: '촬영 시작',
  },

  practice: {
    eyebrow: 'Simulation',
    title: '가상 촬영 연습',
  },

  spots: {
    eyebrow: 'Explore',
    title: '근처 촬영 명소',
  },

  weather: {
    eyebrow: 'Open view',
    title: '날씨 기반 촬영 추천',
  },

  recent: {
    eyebrow: 'My library',
    title: '최근 촬영 기록',
  },

  camera: {
    eyebrow: 'Equipment',
    title: '전체 카메라',
  },

  lens: {
    eyebrow: 'Equipment',
    title: '전체 렌즈',
  },

  'film-camera': {
    eyebrow: 'Analog',
    title: '필름카메라 소개',
  },

  film: {
    eyebrow: 'Film stock',
    title: '필름 소개',
  },

  compare: {
    eyebrow: 'Specification',
    title: '카메라 비교',
  },

  learning: {
    eyebrow: 'Photo school',
    title: '사진 촬영 학습',
  },

  gear: {
    eyebrow: 'Photography tips',
    title: '촬영팁',
  },

  settings: {
    eyebrow: 'Preferences',
    title: '설정',
  },

  'my-equipment': {
    eyebrow: 'My collection',
    title: '내 보유 카메라',
  },

  'compatible-lenses': {
    eyebrow: 'Lens compatibility',
    title: '호환 렌즈',
  },

  'recommended-lenses': {
    eyebrow: 'Lens recommendation',
    title: '기종별 맞춤 렌즈 추천',
  },

  'camera-guide': {
    eyebrow: 'Camera guide',
    title: '카메라 찾기',
  },
}

function App() {
  const [active, setActive] =
    useState<MenuId>('dashboard')

  const [mobileOpen, setMobileOpen] =
    useState(false)

  const [practiceRecords, setPracticeRecords] =
    useState<PracticeRecord[]>(() => {
      try {
        return JSON.parse(
          localStorage.getItem(
            'photoshoot-practice'
          ) || '[]'
        ) as PracticeRecord[]
      } catch {
        return []
      }
    })

  useEffect(() => {
    try {
      localStorage.setItem(
        'photoshoot-practice',
        JSON.stringify(practiceRecords)
      )
    } catch (error) {
      console.error(
        '촬영 기록 저장 실패',
        error
      )
    }
  }, [practiceRecords])

  const addPracticeRecord = (
    record: PracticeRecord,
    previewBlob?: Blob
  ) => {
    setPracticeRecords((current) =>
      [record, ...current].slice(0, 30)
    )

    if (previewBlob) {
      void savePracticeImage(
        record.id,
        previewBlob
      )
        .then(() => {
          setPracticeRecords((current) =>
            current.map((item) =>
              item.id === record.id
                ? {
                    ...item,
                    previewStored: true,
                  }
                : item
            )
          )
        })
        .catch((error) =>
          console.error(
            '미리보기 저장 실패',
            error
          )
        )
    }
  }

  const moveTo = (menu: MenuId) => {
    setActive(menu)
    setMobileOpen(false)
  }

  const heading = titles[active]

  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        onMove={moveTo}
        open={mobileOpen}
      />

      <main className="main-stage">
        <Header
          eyebrow={heading.eyebrow}
          title={heading.title}
          onMenu={() => setMobileOpen(true)}
        />

        {active === 'dashboard' && (
  <DashboardPage
    onMove={moveTo}
    records={practiceRecords}
  />
)}

        {active === 'shoot' && (
          <ShootPage onMove={moveTo} />
        )}

        {active === 'practice' && (
          <PracticePage
            onCapture={addPracticeRecord}
          />
        )}

        {active === 'spots' && (
          <SpotsPage onMove={moveTo} />
        )}

        {active === 'weather' && (
          <WeatherPage onMove={moveTo} />
        )}

        {active === 'recent' && (
          <RecentPage
            records={practiceRecords}
          />
        )}

        {active === 'camera' && (
          <CameraPage onMove={moveTo} />
        )}

        {active === 'lens' && (
          <LensPage onMove={moveTo} />
        )}

        {active === 'film-camera' && (
          <FilmCameraPage onMove={moveTo} />
        )}

        {active === 'film' && (
          <FilmPage onMove={moveTo} />
        )}

        {active === 'compare' && (
          <ComparePage onMove={moveTo} />
        )}

        {active === 'learning' && (
          <LearningPage onMove={moveTo} />
        )}

        {active === 'gear' && (
          <GearPage onMove={moveTo} />
        )}

        {active === 'my-equipment' && (
          <SettingsPage onMove={moveTo} />
        )}

        {(
          active === 'camera-guide' ||
          active === 'compatible-lenses' ||
          active === 'recommended-lenses'
        ) && (
          <EquipmentGuidePage
            key={active}
            mode={active}
            onMove={moveTo}
          />
        )}

        {active === 'settings' && (
          <SettingsPage onMove={moveTo} />
        )}
      </main>

      {mobileOpen && (
        <button
          className="mobile-backdrop"
          aria-label="메뉴 닫기"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </div>
  )
}

export default App
