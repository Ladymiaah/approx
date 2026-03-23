import { Play } from "lucide-react";

const HeroSection = () => {
    return (
        <section className="px-8 py-3 md:px-16 ">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-[#000000] ">
                {/* text section */}
                <div className="">
                    <h1 className="text-5xl md:text-[6rem] ">Your Access to <br/> CryptoCurrency</h1>
                    <p className="text-lg md:text-xl mt-5 text-[#606060] ">
                        Securely store your crypto currency with our card. Keep <br className="hidden md:block"/>
                        your keys safe, and use mobile apps to access all the <br className="hidden md:block"/>
                        necessary features.
                    </p>
                    <div className="flex items-center gap-5 mt-10 md:mt-16">
                        <button className="bg-[#1a4ef2] text-[#b2c7e5] font-semibold text-sm md:text-base rounded-sm py-4 px-4 md:px-6 uppercase ">
                            get approx
                        </button>
                        <div className="flex items-center gap-1 cursor-pointer">
                        <span className="bg-[#2148f6] rounded-full p-2">
                            <Play size={20} className="text-white  " />
                        </span>
                        <h2 className="uppercase font-semibold">Watch video</h2>
                        </div>
                        </div>
                        <img src="/brand-img.png" alt="brand image" className="w-full md:max-w-lg mt-10 md:mt-20 mb-5" />
                </div>
                {/* image section */}
                <div className="">
                    <img src="/hero-img.png" alt="hero image" className="w-full max-w-4xl h-auto mb-5 " />
                </div>
            </div>
        </section>
    )
}

export default HeroSection;