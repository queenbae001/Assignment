import React from 'react'
import './Nav.css'
import { Link } from 'react-router-dom'


const Nav = () => {
  return (
    <div className='logo'>
        <div className='Nav' >
        <h1>Quee<span>nie</span></h1>
       </div >
        <div className='menu'>
          <ul>
            <li> <Link to="/"className='jar'>Home </Link></li>
            <li> <Link to="/About"className='jar'>About </Link></li>
            <li> <Link to='/Login'className='jar'>Login </Link></li>
            <li> <Link to='/Register'className='jar'>Register </Link></li>
            <li> <Link to='/Form'className='jar'>Form</Link></li>
          </ul>
        </div>

    </div>
  )
}

export default Nav