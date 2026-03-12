import React from 'react'
import './Header3.css'

const Header3 = () => {
  return (
     <div className="main_header">

      <div className="logo">
        <img src='https://group-live.jumia.is/images/press/articles/jumia-announces-leadership-changes-to-support-its-journey-towards-profitability.png'/>
      </div>

      <div className="search_section">
        <input type="text" placeholder="Search products, brands and categories" />
        <button className='search'>Search</button>
      </div>

      <div className="right_menu">
        <p>Account</p>
        <p>Help</p>
        <p>Cart</p>
      </div>

    </div>
  )
}

export default Header3
