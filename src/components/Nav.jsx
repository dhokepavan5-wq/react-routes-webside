import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='nav'>
      <h3>Pawan dhoke</h3>
      <div>
        <Link to='/'>Home</Link>
        <Link to='/Abouts'>Abouts</Link>
        <Link to='/Contact'>Contact</Link>
    </div>
    </div>
  )
}

export default Nav