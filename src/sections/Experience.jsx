function Experience() {
    const skills = [
        "C/C++",
        "Java",
        "Python",
        "Bash",
        "Design Patterns",
        "OOP",
        "Algorithms",
        "Data Structures",
        "Computer Vision",
        "Data Analysis",
        "Machine Learning",
        "PySpark",
    ];
    return (
        <section id="experience" className="bg-(--l2) px-4 sm:px-8 md:px-14 py-20 sm:py-24">
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight md:text-center mb-8 sm:mb-10">
                I also have a <span className="text-(--btn1)">decent</span> amount of experience with
            </h2>
            <div className="flex flex-wrap justify-center gap-4 lg:w-4/5 sm:mx-auto pb-20">
                {skills.map((skill, index) => {
                    return (
                        <div key={index} className={"bg-(--l1) rounded font-lg font-medium text-center px-8 py-4"}>
                            {skill}
                        </div> 
                    )
                })}
            </div>
            <hr className="w-96 h-1 border-0 rounded mx-auto bg-(--l1)" />
        </section>
    )
}
export default Experience;