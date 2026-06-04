import IEEE from '../assets/IEEE.jpg';
import Enactus from '../assets/Enactus.jpg';
import GDSC from '../assets/GDSC.jpg';
import YLY from '../assets/YLY.jpg';

function Activities() {
    const activities = [
        {
            img: IEEE,
            link: "https://www.facebook.com/ieee.bns/",
        },
        {
            img: Enactus,
            link: "https://www.facebook.com/EnactusBNS/",
        },
        {
            img: GDSC,
            link: "https://www.facebook.com/people/GDSC-Beni-Suef-University/61550883015259/",
        },
        {
            img: YLY,
            link: "https://www.facebook.com/groups/2305150179621763/",
        }
    ];
    return (
        <section id="activities" className="bg-(--l2) px-4 sm:px-8 md:px-12 py-20">
            <h2 className="py-10 md:py-0 text-4xl md:text-6xl text-center font-bold mb-12 sm:mb-16">
                <span
                    // className="text-transparent bg-clip-text bg-linear-to-r from-(--gradi1) to-(--btn1)"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, var(--gradi1), var(--btn1))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                >
                    Student Activites & NGOs</span> I've worked with
            </h2>
            <div className="grid gap-6 sm:gap-8 grid-cols-2 sm:grid-cols-2 md:grid-cols-4 mb-10 sm:w-4/5 mx-auto px-2">
                {activities.map((activity, index) => (
                    <a
                        key={index}
                        href={activity.link}
                        target="_blank"
                        rel="noreferrer"
                        className="flex justify-center items-center"
                    >
                        <img
                            className="w-32 h-32 p-1 rounded-full ring-2 "
                            src={activity.img}
                            alt={`activity-${index}`}
                        />
                    </a>
                ))}
            </div>
        </section>
    )
}
export default Activities;