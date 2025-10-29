import React from 'react'
import { TypeAnimation } from 'react-type-animation';

function About() {
  return (
    <section id="about" className="h-screen bg-gray-900 px-12">
        <div className="h-[88vh] flex flex-col justify-end">
        <TypeAnimation
          sequence={['Ahlan!', 1000, 'Hey!', 1500, 'Hola!', 1500, 'Hallo!', 1000, 'Bonjour!', 1500]}
        //   wrapper="span"
          cursor={true}
          repeat={Infinity}
          className="mb-4 text-6xl font-extrabold tracking-tight leading-none text-gray-300"
          speed={50}
        />

        <h1 className='mb-4 text-8xl font-extrabold tracking-tight leading-none text-white'>
            I'm {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500"> 
                Alaa.</span>
        </h1>

        <h2 className="leading-relaxed text-3xl font-bold tracking-tight text-white">
              I'm a {" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">
                Software Engineer.
              </span>
        </h2>      

        <p className="max-w-2xl mb-6 font-light mb-8 text-xl text-gray-400">
              Are you looking for an Engineer with a sense of humor and a love for
              coding? Lucky you! You've found the perfect match.
            </p>

        <div>
            <a
                // href={Resume}
                target="_blank"
                rel="noreferrer"     
                className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-gray-900 rounded-lg border border-gray-300 hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 text-white border-gray-700 hover:bg-gray-700 focus:ring-gray-800 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="mr-2 -ml-1 w-5 h-5"
                >
                  <path fillRule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625zM7.5 15a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5A.75.75 0 017.5 15zm.75 2.25a.75.75 0 000 1.5H12a.75.75 0 000-1.5H8.25z" clipRule="evenodd"/>
                  <path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
                </svg>
                See my resume
              </a>
        </div>
       </div> 
    </section>
  )
}

export default About