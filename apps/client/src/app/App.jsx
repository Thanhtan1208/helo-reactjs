// app/ = phần khung của ứng dụng: layout chung + khai báo route
import { Navigate, Route, Routes } from 'react-router'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import HomePage from '../features/home/HomePage.jsx'
import MembersPage from '../features/members/MembersPage.jsx'
import AboutPage from '../features/about/AboutPage.jsx'
import ContactPage from '../features/contact/ContactPage.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
