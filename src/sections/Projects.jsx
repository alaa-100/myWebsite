import p16 from "../assets/projects/p16.png";
import p15 from "../assets/projects/p15.png";
import p14 from "../assets/projects/p14.png";
import p13 from "../assets/projects/p13.png";
import p12 from "../assets/projects/p12.png";
import p11 from "../assets/projects/p11.png";
import p10 from "../assets/projects/p10.png";
import p9 from "../assets/projects/p9.png";
import p8 from "../assets/projects/p8.png";
import p7 from "../assets/projects/p7.png";
import p6 from "../assets/projects/p6.png";
import p5 from "../assets/projects/p5.png";
import p4 from "../assets/projects/p4.png";
import p3 from "../assets/projects/p3.png";
import p2 from "../assets/projects/p2.png";
import p1 from "../assets/projects/p1.png";

import { Icon } from "@iconify/react";
import { useState, useEffect } from "react";

function Projects() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [imageStack, setImageStack] = useState([]);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const projects = [
        {
            id: "p3",
            title: "AI CV Assistant",
            description: "A web app built to help job seekers create professional resumes, improve ATS compatibility, match resumes with job descriptions, generate AI-powered cover letters, and assist recruiters in finding the best candidates.",
            tech: "Next.js App Router, TypeScript, Tailwind CSS, React Query, React Hook Form and Node.js, Open Router AI.",
            demo: "https://ai-cv-assistant-mu.vercel.app/",
            images: [p9, p10, p11, p12, p13, p14, p15, p16]
        },
        {
            id: "p2",
            title: "Num2Verify",
            description: "DEPI grad project, a web app that provides virtual phone numbers for receiving messages, helping users avoid spam or access restricted services. For production use, licensing from the NTRA is required, and data sources must be coordinated.",
            tech: "React.js, Node.js.",
            link: "https://github.com/MohamedAdel86/num2verify",
            images: [p1, p2, p3, p4, p5, p6]
        },
        {
            id: "p1",
            title: "Tasty Tales",
            description: "ALX grad project, a web app which is born to show and populate recipes to its users. Its core goal is to create a platform that will enable users focusing on chefs and cooks to be guided by some of the well-taste recipes that ensure a delicious meal to be served.",
            tech: "React.js, FastAPI.",
            link: "https://github.com/oyadier/tasty_tales",
            images: [p7, p8]
        }
    ];

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && selectedImage) {
                setSelectedImage(null);
                setImageStack([]);
            }
        };

        const handleBackdropClick = (e) => {
            if (e.target.id === "modal-backdrop") {
                setSelectedImage(null);
                setImageStack([]);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("click", handleBackdropClick);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("click", handleBackdropClick);
        };
    }, [selectedImage]);

    const handleImageClick = (project) => {
        setImageStack(project.images || []);
        setSelectedImage(project.images?.[0]);
        setCurrentImageIndex(0);
    };

    const goToPrevious = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? imageStack.length - 1 : prev - 1));
    };

    const goToNext = () => {
        setCurrentImageIndex((prev) => (prev === imageStack.length - 1 ? 0 : prev + 1));
    };

    return (
        <section id="projects" className="bg-(--l2) px-6 lg:px-12 py-12 sm:py-16 md:py-24">
            <div>
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold">
                    Some <span 
                    // className="text-transparent bg-clip-text bg-linear-to-r from-(--gradi1) to-(--btn1)"
                        style={{
                            backgroundImage:
                                "linear-gradient(to right, var(--gradi1), var(--btn1))",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        Previous</span> Projects
                </h2>
                <p className="text-(--txt1) text-2xl md:text-5xl font-semibold mb-10">
                    but I am eager to take on more. </p>
            </div>
            <ul className="border-l border-(--txt1)/30 pl-2 flex flex-col gap-8">
                {projects.map((project) => (
                    <li key={project.id} className="mb-10 relative flex flex-col xl:flex-row gap-2">
                        <Icon icon="pinhead:dot" width="20" height="20" className="absolute -left-4.5 top-1" />
                        <div>
                            <h3 className="pb-1 text-lg font-semibold">
                                {project.title}
                            </h3>
                            <p className="text-(--txt1) pb-5">
                                {project.description}
                            </p>
                            <p className="text-(--txt1)">
                                <span className="font-bold">Tools and Technologies:</span> {project.tech}
                                {project.link && (
                                <a href={project.link} target="_blank" >
                                    <Icon icon="mdi:github" width="20" height="20" className="inline ml-3" /></a>
                                )}    
                                {project.demo && (
                                    <a href={project.demo} target="_blank" className="text-(--txt)">
                                        <span className="font-bold ml-5 mr-1">Demo</span>
                                        <Icon icon="majesticons:open" className="inline sm:w-5 sm:h-5"/></a>

                                )}
                            </p>
                        </div>
                        <div className="relative w-80 h-40">
                            {project.images.map((img, index) => (
                                <div
                                    key={index}
                                    onClick={() => handleImageClick(project)}
                                    className="absolute w-45 h-30 cursor-pointer transition-all duration-300 hover:shadow-2xl"
                                    style={{
                                        transform: `translateX(${index * 12}px) translateY(${index * 12}px) scale(${1 - index * 0.03})`,
                                        zIndex: project.images.length - index,
                                    }}
                                >
                                    <img
                                        src={img}
                                        alt={`${project.id}-${index}`}
                                        className="w-full h-full object-cover rounded-lg shadow-lg"
                                    />
                                </div>
                            ))}
                        </div>
                    </li>
                ))}
            </ul>

            {selectedImage && imageStack.length > 0 && (
                <div
                    className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
                >
                    <div className="relative w-full max-w-4xl">
                        <div id="modal-backdrop" className="relative h-96 md:h-screen md:max-h-[80vh] flex items-center justify-center">
                            <img
                                src={imageStack[currentImageIndex]}
                                alt={`carousel-${currentImageIndex}`}
                                className="w-full max-h-full object-contain rounded-lg"
                            />
                        </div>

                        <button
                            onClick={goToPrevious}
                            className="absolute -left-15 top-1/2  hover:bg-white/30 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold transition-all"
                        >
                            ‹
                        </button>

                        <button
                            onClick={goToNext}
                            className="absolute -right-15 top-1/2 hover:bg-white/30 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold transition-all"
                        >
                            ›
                        </button>

                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-black/60 px-4 py-2 rounded-full text-sm">
                            {currentImageIndex + 1} / {imageStack.length}
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}
export default Projects;