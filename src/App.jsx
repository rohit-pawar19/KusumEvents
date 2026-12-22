import Navbar from './Componenet/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './MainPages/About'
import Services from './MainPages/Services'
import Gallery from './MainPages/Gallery'
import Contact from './Pages/Contact'
import Footer from './Componenet/Footer'


function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>}/>
        <Route path='/service' element={<Services/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App


