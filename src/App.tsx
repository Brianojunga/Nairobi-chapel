import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import PageScrollbar from './components/layout/PageScrollbar'
import ScrollManager from './components/layout/ScrollManager'
import PlayerProvider from './components/player/PlayerProvider'
import { useDarkMode } from './lib/useDarkMode'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Leadership = lazy(() => import('./pages/Leadership'))
const Sermons = lazy(() => import('./pages/Sermons'))
const Ministries = lazy(() => import('./pages/Ministries'))
const Events = lazy(() => import('./pages/Events'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Give = lazy(() => import('./pages/Give'))
const Contact = lazy(() => import('./pages/Contact'))
const Announcements = lazy(() => import('./pages/Announcements'))
const AnnouncementDetail = lazy(() => import('./pages/AnnouncementDetail'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  const { dark, toggleDark } = useDarkMode()

  return (
    <BrowserRouter>
      <a href="#main" className="sr-only z-30 bg-accent px-6 py-3 font-bold text-on-accent focus:not-sr-only focus:absolute">Skip to content</a>
      <PlayerProvider>
        <Header dark={dark} onToggleDark={toggleDark} />
        <main id="main" tabIndex={-1} className="min-h-screen focus:outline-none">
          <Suspense fallback={<p role="status" className="min-h-screen px-5 pt-40 md:px-10">Loading the page…</p>}>
            <ScrollManager />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/about/leadership" element={<Leadership />} />
              <Route path="/sermons" element={<Sermons />} />
              <Route path="/ministries" element={<Ministries />} />
              <Route path="/events" element={<Events />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/give" element={<Give />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/announcements" element={<Announcements />} />
              <Route path="/announcements/:id" element={<AnnouncementDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer dark={dark} onToggleDark={toggleDark} />
        <PageScrollbar />
      </PlayerProvider>
    </BrowserRouter>
  )
}
