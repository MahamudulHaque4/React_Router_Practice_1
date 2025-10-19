import React from 'react'
import { Link, NavLink } from 'react-router'
import './Header.css'

const Header = () => {
  return (
    <div>
      This is Header Component
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/mobiles">Mobiles</NavLink>
        <NavLink to="/laptops">Laptops</NavLink>
        <NavLink to="/app">App</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/users2">Users2</NavLink>
      </nav>
    </div>
  )
}

export default Header
