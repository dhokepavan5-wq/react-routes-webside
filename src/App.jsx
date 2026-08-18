import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Abouts from './pages/Abouts'
import Contact from './pages/Contact'
import Nav from './components/Nav'

const App = () => {
  return (
    <div>
      <Nav/>
      <Routes>
        <Route path='/' element={<Home />}></Route>

       <Route path='/Abouts' element={<Abouts />}></Route>

         <Route path='/Contact' element={<Contact />}></Route>
      </Routes>
    </div>
  )
}

export default App