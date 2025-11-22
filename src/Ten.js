// ! 10. build a basic routing setup with react router.

import React from 'react'
import { BrowserRouter, Link, Routes,Route} from 'react-router-dom'
import Contact from './forRouter/Contact'
import About from './forRouter/About'
import Home from './forRouter/Home'

function Ten() {
  return (
    <BrowserRouter>
      <nav>
        <ul>
          <li>
            <Link to='/'>Home</Link>
          </li>
          <li>
            <Link to='/contact'>Contact</Link>
          </li>
          <li>
            <Link to='/about'>About</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/about' element={<About/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default Ten