import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import RootLayout from './components/Layout/RootLayout'
import Home from './page/Home'
import About from './page/About'
import Projects from './page/Projects'
import ProjectDetails from './page/ProjectDetails'
import Contact from './page/Contact'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Routes>
  <Route path="/" element={<RootLayout />}>
    <Route index element={<Home />} />
    <Route path="about" element={<About />} />
    <Route path="Projects" element={<Projects />} />
    <Route path="ProjectDetails" element={<ProjectDetails />} />
    <Route path="contact" element={<Contact />} />
    
  </Route>
</Routes>
    </>
  )
}

export default App
