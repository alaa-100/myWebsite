import { Icon } from '@iconify/react';
function Footer() {
    return (
        <footer className="bg-(--foot) px-4 sm:px-6 md:px-8 lg:px-14 py-4 sm:py-5 md:py-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-center sm:text-left">
                <p className="text-base sm:text-lg md:text-xl font-extrabold sm:ml-4">ALAA REDA</p>
                <p className="text-(--txt1) text-xs sm:text-sm">
                    &copy; 2026 This website is developed by Alaa Reda —
                </p>
            </div>
            <div className="flex gap-2 sm:gap-3">
                <a href="https://www.github.com/alaa-100/" target="_blank" rel="noopener noreferrer" aria-label="Visit Alaa Reda on GitHub" className="pt-1"> 
                    <Icon icon="mingcute:github-fill" color="var(--txt1)" width="18" height="18" className="sm:w-5 sm:h-5" />
                </a>
                <a href="https://www.linkedin.com/in/alaareda1/" target="_blank" rel="noopener noreferrer" aria-label="Visit Alaa Reda on LinkedIn">
                    <Icon icon="eva:linkedin-fill" color="var(--txt1)" width="20" height="20" className="sm:w-6 sm:h-6" />
                </a>
            </div>

        </footer>

    )
}
export default Footer;