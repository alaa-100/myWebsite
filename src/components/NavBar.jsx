import React from 'react'
import { HashLink as Link } from 'react-router-hash-link';

function NavBar() {
  return (
    <>
    <nav className="flex px-10 py-4 bg-gray-800 text-white">
        <p className="text-xl font-extrabold">ALAA REDA</p>

        <div className="flex space-x-8 mx-auto cursor-pointer text-gray-400">
        <Link smooth to="/#about" className="text-indigo-400">Who am I?</Link>
        <Link smooth to="/#skills" className="hover:text-white">Why you should hire me?</Link>
        <Link smooth to="/#contact" className="hover:text-white">Contact me</Link>
        </div>
    </nav>
      </>
  )
}

export default NavBar