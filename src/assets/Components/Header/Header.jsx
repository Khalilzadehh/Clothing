import React from 'react'
import "./header.css"

const Header = () => {
  return (
    <header>
      <nav>
        <div className="logo">
            <span className='logo-span'><b>SIXTEEN</b> <span className='red'><b>CLOTHING</b></span></span>
            <ul>
                <li><a href="">Home</a></li>
                <li><a href="">Our Products</a></li>
                <li><a href="">About Us</a></li>
                <li><a href="">Contact</a></li>
            </ul>
        </div>
      </nav>
    </header>
  )
}

export default Header
