import { useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Course from './pages/Course'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import { Route, Routes } from 'react-router-dom'
import CourseDetails from "./pages/CourseDetails";



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <div className="content-wrapper">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/course' element={<Course />} />
          <Route path="/course-details/:id" element={<CourseDetails />} />
          <Route path='/home' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App
