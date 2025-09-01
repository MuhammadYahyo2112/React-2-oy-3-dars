import React from 'react'
import { NavLink } from 'react-router-dom'
import img from '../assets/imageHed.svg'

const Header = () => {
  return (
    <header>
      <div className='flex items-center justify-center gap-[30px]'>
        <img src={img} alt="" />
        <div>
          <h3 className='p-[20px]'>+998 (90)-606-66-66</h3>
          <button className='btn w-[238px] h-[36px] bg-[#01AEE7] text-white'>
            оставить заявку
          </button>
        </div>
      </div>

      <ul className='flex items-center justify-center gap-[20px] mt-[50px]'>
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive ? "text-blue-500 font-bold" : ""
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/About" 
            className={({ isActive }) => 
              isActive ? "text-blue-500 font-bold" : ""
            }
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/Contact" 
            className={({ isActive }) => 
              isActive ? "text-blue-500 font-bold" : ""
            }
          >
            Contact
          </NavLink>
        </li>
      </ul>
    </header>
  )
}

export default Header
