import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import SystemPage from './pages/SystemPage'
import MemoriesPage from './pages/MemoriesPage'
import AchievementsPage from './pages/AchievementsPage'
import CallPage from './pages/CallPage'
import MessagePage from './pages/MessagePage'
import GalleryPage from './pages/GalleryPage'
import LegacyPage from './pages/LegacyPage'
import MissionPage from './pages/MissionPage'
import ThankYouPage from './pages/ThankYouPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="system" element={<SystemPage />} />
        <Route path="memories" element={<MemoriesPage />} />
        <Route path="achievements" element={<AchievementsPage />} />
        <Route path="call" element={<CallPage />} />
        <Route path="message" element={<MessagePage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="legacy" element={<LegacyPage />} />
        <Route path="mission" element={<MissionPage />} />
        <Route path="thank-you" element={<ThankYouPage />} />
      </Route>
    </Routes>
  )
}
