import guy from "../assets/images/guy.png"

const HeroSection = () => {
    return (
        <div className="mx-auto max-w-3xl flex flex-col md:flex-row items-center justify-center gap-10 py-14 px-4 md:px-0">
            {/* Left side: text */}
            <div className="text-[#21243D] space-y-2 text-center md:text-left">
                <div>
                    <h1 className="text-[44px] font-bold">Hi, I am Sly,</h1>
                    <h1 className="text-[44px] font-bold">DevOps Engineer</h1>
                </div>
                <p className="text-base">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
                    Aliquam sed officia, quo in eius eos exercitationem. Sit laboriosam saepe molestiae!
                </p>
                <button className="bg-[#FF6464] text-white px-4 py-2 text-xl">Download Resume</button>
            </div>

            {/* Right side: image */}
            <div className="order-first md:order-last">
                <img src={guy} alt="the guy smiling" className="rounded-full h-56 w-56 md:h-48 md:w-84" />
            </div>
        </div>
    )
}

export default HeroSection
