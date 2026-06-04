function About() {
    return (
        <section id="about" className="bg-(--l2) px-4 lg:px-12 pt-40 lg:py-30 xl:h-[90vh]">
            <h2 className="text-4xl font-bold mb-2 md:mb-5">Welcome to my portfolio, where code never sleeps and
                <span className="text-(--btn1)"> neither do I!</span></h2>
            <article className="text-(--txt1) py-10"> 
            <p className="font-semibold mb-3 text-(--txt) text-lg">I'm Alaa Reda, a 2025 B.Sc. graduate in Computers and Artificial Intelligence, Beni Suef University.</p>
            <p className="text-sm sm:text-base mb-3">When I was a student, I was highly involved in campus life. From organizing events and 
                volunteering in my community to participating in clubs and extracurricular activities, 
                I believed that student life is an essential part of the university experience.</p>
            <p className="text-sm sm:text-base mb-3"> Of course, my first love is always technology. So I've honed my skills in computer science, 
                programming and software development. I'm constantly learning and expanding my knowledge, 
                and I'm excited to see where my career in technology will take me.</p>
            <p className="text-sm sm:text-base">Thanks for stopping by, and I look forward to connecting with you soon!</p>
            </article>
            <hr className="w-96 h-1 border-0 rounded mx-auto bg-(--l1) mt-30" />
        </section>
    );
}
export default About;