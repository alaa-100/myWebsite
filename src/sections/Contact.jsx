import { Icon } from '@iconify/react';
import co1 from '../assets/co-1.png';
import co2 from '../assets/co-2.png';
import co3 from '../assets/co-3.png';

function Contact(){
    const labels=[
        {id: 1, image: co1, text: "You need workforce"},
        {id: 2, image: co2, text: "I need experience"},
        {id: 3, image: co3, text: "So it sounds like a match"}
    ]
    return (
        <>
        <section id="contact" className="px-4 sm:px-6 md:px-8 lg:px-16 py-12 sm:py-16 md:py-20 lg:py-25">
            <h1 className="text-5xl sm:text-5xl md:text-6xl lg:text-8xl font-extrabold text-center underline decoration-(--btn1) mb-8 
            sm:mb-10 md:mb-12">
                After all ...</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {labels.map((label) => (
                    <figure key={label.id} className="relative max-w-sm mx-auto">
                        <img src={label.image} alt="" className="rounded-lg" />
                        <figcaption className="text-(--txt2) absolute bottom-6 pl-4  text-lg md:text-2xl font-bold shadow">
                            {label.text}
                        </figcaption>
                    </figure>
                ))}
            </div>
        </section>
        <section className="bg-(--l1) py-12 sm:py-16 md:py-20 lg:py-30">
            <ul className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 justify-center items-center px-4 list-none">
                <li className="flex flex-col items-center">
                    <p className="font-extrabold text-2xl sm:text-3xl md:text-4xl mb-2">
                        EMAIL ME
                    </p>
                    <div className="text-sm sm:text-base">
                        <a href="mailto: alaaredaa101@gmail.com" target="_blank" rel="noopener noreferrer" className="text-(--btn1) font-medium">
                            alaaredaa101@gmail.com
                        </a>
                        <Icon icon="mdi:arrow-right" color="var(--btn1)" width="16" height="16" className="inline sm:w-5 sm:h-5"/>
                    </div>
                </li>
                <li className="flex flex-col items-center">
                    <p className="font-extrabold text-2xl sm:text-3xl md:text-4xl mb-2">
                        CALL ME
                    </p>
                    <div className="text-sm sm:text-base">
                        <a href="tel:+20109785060" className="text-(--btn1) font-medium">
                            +20l097850630
                        </a>
                    </div>
                </li>
                <li className="pl-2 sm:pl-4 sm:self-start">
                    <a href="https://www.linkedin.com/in/alaareda1/" target="_blank" rel="noopener noreferrer" aria-label="Visit Alaa Reda on LinkedIn">
                        <Icon icon="eva:linkedin-fill" width="36" height="36" className="sm:w-12 sm:h-12"/>
                    </a>
                </li>
            </ul>
        </section>
        </>
    )
}
export default Contact;