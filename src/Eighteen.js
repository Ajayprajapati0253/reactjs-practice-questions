// ! 18 implement a responsive navigation menu with a hamburger.
import React, { useState } from 'react'
import './styles/Eighteen.css'



export default function Eighteen() {

    const[isOpen,setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

  return (
    <div>
        <button className='menu-icon' onClick={toggleMenu}>
            &#9776;
        </button>
        <ul className={`menu ${isOpen?'open':''}`}>
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
        </ul>
    </div>
  )
}


