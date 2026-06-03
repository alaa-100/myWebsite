import List from "../components/List";

function Skills() {
    const skills = [
  {
    id: 1,
    title: "Front-End Development",
    color: "#3e82f7",
    icon: "jam:screen",
    items: [
      "HTML",
      "CSS/SASS",
      "JavaScript",
      "React.js / Next.js",
    ],
  },

  {
    id: 2,
    title: "Back-End Development",
    color: "#f59e0b",
    icon: "akar-icons:gear",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },

  {
  id: 3,
  title: "Databases",
  color: "#e84694",
  icon: "mi:database",
  items: [
    "MySQL",
    "SQLServer",
    "PostgreSQL",
    "MongoDB",
  ],
},

{
  id: 4,
  title: "UI/UX & Tools",
  color: "#10b981",
  icon: "lucide:brush",
  items: [
    "Tailwind",
    "MaterialUI",
    "Git & Github",
  ],
}
];
    return (
        <section id="skills" className="px-4 sm:px-8 md:px-12 py-16 sm:py-24 md:py-30">
            <div className="py-15 md:py-0 px-2">
            <h2 className="text-6xl md:text-center font-extrabold mb-4">
                I will take care of your <span className="text-(--btn1)">work.</span>
            </h2>
            <p className="text-(--txt1) md:text-center text-base md:w-150 mx-auto">From front-end design to back-end coding, 
                I have the full stack development skills needed to bring your digital vision to life.</p>
            </div>
            <div className="flex flex-col md:flex-row gap-8 md:mt-12 md:justify-center">
            {skills.map((skill) => (
                <List
                    key={skill.id}
                    icon={skill.icon}
                    color={skill.color}
                    title={skill.title}
                    items={skill.items}
                />
            ))}
            </div>
        </section>
    )
}
export default Skills;