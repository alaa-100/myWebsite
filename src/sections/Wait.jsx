import wait from '../assets/wait.png';
function Wait() {
    return (
<section
  className="bg-center bg-cover bg-no-repeat bg-(--btn1) bg-blend-multiply h-[30vh] sm:h-[60vh] xl:h-[82vh] flex justify-center items-center px-4"
  style={{ backgroundImage: `url(${wait})` }}
>                <h1 className="text-(--txt2) text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-center">
                    But wait, there's more...
                </h1>
        </section>
    )
}
export default Wait;