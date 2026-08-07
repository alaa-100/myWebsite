import React from 'react'
import { Icon } from "@iconify/react";
import { TypeAnimation } from 'react-type-animation';
import { HashLink as Link } from 'react-router-hash-link';
import Resume from "../assets/Alaa Reda_Resume.pdf";

function Header() {
  return (
    <header id="home" className="h-screen flex flex-col xl:justify-end justify-center  
    sm:w-3/4 md:w-1/2 mx-auto px-4 pb-25">
      <TypeAnimation
        sequence={['Ahlan!', 1000, 'Hey!', 1500, 'Hola!', 1500, 'Hallo!', 1000, 'Bonjour!', 1500]}
        //   wrapper="span"
        cursor={true}
        repeat={Infinity}
        className="mb-4 text-5xl lg:text-6xl font-extrabold tracking-tight text-(--txt1) "
        speed={50}
      />

      <h1 className='mb-2 text-6xl md:text-8xl font-extrabold tracking-tight md:text-center'>
        I'm {" "}
        <span
          // className="text-transparent bg-clip-text bg-linear-to-r from-(--gradi1) to-(--btn1)"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--gradi1), var(--btn1))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Alaa.</span>
      </h1>

      <h2 className="leading-relaxed text-2xl md:text-3xl font-bold tracking-tight mb-2 md:text-center">
        I'm a {" "}
        <span className="text-transparent bg-clip-text bg-linear-to-r from-pink-500 to-orange-400">
          Software Engineer.
        </span>
      </h2>

      <p className="max-w-3xl mb-7 font-light md:text-xl text-(--txt1) md:text-center">
        Are you looking for an Engineer with {/*a sense of humor and*/} a love for coding?
        <br/> Lucky you! You've found the perfect match.
      </p>

      <div className="flex flex-col sm:flex-row sm:justify-center gap-y-4 sm:gap-x-4
                        font-semibold mx-auto w-full sm:w-auto">
        <Link smooth to="/#about" className="py-3 px-5 text-center gap-2 text-base
                 rounded-lg bg-(--btn1) hover:bg-(--btn2) cursor-pointer">Who am I?</Link>
        <a
          href={Resume}
          target="_blank"
          rel="noreferrer"
          className="inline-flex justify-center items-center py-3 px-5 text-center gap-2
                 rounded-lg border border-(--l2) hover:bg-(--l1) cursor-pointer"
        >
          <Icon icon="f7:doc-text-fill" width="20" height="20" />
          {"    "}
          See my resume
        </a>
      </div>
    </header>
  )
}

export default Header