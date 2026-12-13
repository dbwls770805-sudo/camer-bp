import VirtualPractice from '../components/VirtualPractice'
import type { PracticeRecord } from '../types'

function PracticePage({ onCapture }: { onCapture: (record: PracticeRecord) => void }) {
  return <VirtualPractice onCapture={onCapture} />
}

export default PracticePage
