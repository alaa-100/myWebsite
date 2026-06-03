import React from 'react'
import { HashLink as Link } from 'react-router-hash-link';

function NavBar() {
  return (
    <>
    <nav className="flex px-4 sm:px-10 py-4 bg-(--l2) font-medium">
        <p className="text-xl font-extrabold">ALAA REDA</p>

        <div className="hidden md:flex gap-8 mx-auto cursor-pointer text-(--txt1)">
        <Link smooth to="/#about" className="text-(--btn1) hover:text-(--btn2)">Who am I?</Link>
        <Link smooth to="/#skills" className="hover:text-(--txt)">Why hire me?</Link>
        <Link smooth to="/#contact" className="hover:text-(--txt)">Contact</Link>
        </div>
    </nav>
      </>
  )
}

export default NavBar