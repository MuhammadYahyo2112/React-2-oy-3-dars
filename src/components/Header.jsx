import React from 'react'
import { Link } from 'react-router-dom'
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
          <Link
            to="/"
            className="font-bold text-gray-800 hover:text-blue-500 transition-colors duration-300"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/About"
            className="font-bold text-gray-800 hover:text-blue-500 transition-colors duration-300"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            to="/Contact"
            className="font-bold text-gray-800 hover:text-blue-500 transition-colors duration-300"
          >
            Contact
          </Link>
        </li>
         <li>
          <Link
            to="/gooo"
            className="font-bold text-gray-800 hover:text-blue-500 transition-colors duration-300"
          >
            tortinchi
          </Link>
        </li> 
           <li>
          <Link
            to="/Beshinchi"
            className="font-bold text-gray-800 hover:text-blue-500 transition-colors duration-300"
          >
            Beshinci 
          </Link>
        </li> 
        
        
      </ul>
    </header>
  )
}

export default Header
