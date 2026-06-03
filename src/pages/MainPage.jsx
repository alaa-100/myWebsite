import NavBar from '../sections/NavBar.jsx';
import Header from '../sections/Header.jsx';
import About from '../sections/About.jsx';
import Activities from '../sections/Activities.jsx';
import Skills from '../sections/Skills.jsx';
import Wait from '../sections/Wait.jsx';
import Experience from '../sections/Experience.jsx';
import Projects from '../sections/Projects.jsx';
import Contact from '../sections/Contact.jsx';
import Footer from '../sections/Footer.jsx';
import React from 'react';

function MainPage() {
    return (
        <>
            <NavBar />
            <Header />
            <main>
                <About />
                <Activities />
                <Skills />
                <Wait />
                <Experience />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
export default MainPage;
