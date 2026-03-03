import React from 'react';
import { NavLink } from 'react-router';
import logo from '../../assets/pngtree-keep-clean-sign-vector-png-image_20989655.png'
import avatar from '../../assets/avatar.jpg'

function Navbar() {
    const links = (
        <>
        <NavLink className='m-2 text-grey-800 hover:text-green-600' to='/'>Home</NavLink>
        <NavLink className='m-2 text-grey-800 hover:text-green-600' to='/all-issues'>All Issues</NavLink>
        <NavLink className='m-2 text-grey-800 hover:text-green-600' to='/add-issues'>Add Issues</NavLink>
        <NavLink className='m-2 text-grey-800 hover:text-green-600' to='/my-issues'>My Issues</NavLink>
        <NavLink className='m-2 text-grey-800 hover:text-green-600' to='/my-contribution'>My Contribution</NavLink>
        </>
    )
    return (
      <nav>
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">
      <img src={logo} alt="Logo" className="h-15 w-15 mr-2" />
     Community Cleanliness Portal
    </a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end gap-2">
    <img className="h-12 w-12 mr-2 rounded-4xl" src={avatar} alt="" />
    <a className="btn">Login</a>
    <a className="btn">Register</a>
  </div>
</div>
      </nav>
    );
}

export default Navbar;