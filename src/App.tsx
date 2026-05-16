import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import NavPage from './pages/NavPage'
import IntroPage from './pages/IntroPage'
import MuseumPage from './pages/MuseumPage'
import GalleryPage from './pages/GalleryPage'
import StoriesPage from './pages/StoriesPage'
import SurveyPage from './pages/SurveyPage'
import InterviewPage from './pages/InterviewPage'
import WorkDetail from './pages/WorkDetail'
import CustomCursor from './sections/CustomCursor'

export default function App() {
  return (
    <>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nav" element={<NavPage />} />
        <Route path="/intro" element={<IntroPage />} />
        <Route path="/museum" element={<MuseumPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/survey" element={<SurveyPage />} />
        <Route path="/interview" element={<InterviewPage />} />
        <Route path="/work/:id" element={<WorkDetail />} />
      </Routes>
    </>
  )
}
