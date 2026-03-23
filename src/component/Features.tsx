import { ArrowLeft, ArrowRight } from "lucide-react"

const Features = () => {
    return (
        <div>
        <div className="px-8 py-3 md:px-16">
            <div className="flex flex-col md:flex-row md:justify-between border-b border-[#000000]">
{/* left section  */}

<div className="mb-8 md:mt-16">
    <h1 className="text-4xl md:text-6xl text-center md:text-left">
        One Solution <br/> to All Your <br/> Crypto Needs
    </h1>
</div>

{/* right section  */}
<div className="grid md:grid-cols-2 gap-6 mb-8 md:px-20 md:mt-16">
    <div className="">
        <img src="/icon1.png" alt="ultra secure connection" className="w-12 h-12" />
        <h1 className="text-lg mt-2">ultra secure connection</h1>
        <p className="">The connection is secure with <br className="hidden md:block" /> cutting-edge protocol</p>
    </div>
    <div className="">
        <img src="/icon2.png" alt="coins & tokens" className="w-14 h-12" />
        <h1 className="text-lg mt-2">500+ Coins & Tokens</h1>
        <p className="">Make transactions using hundreds <br className="hidden md:block" /> of coins and tokens</p>
    </div>
<div className="">
        <img src="/icon3.png" alt="grow your asssets" className="w-12 h-12" />
        <h1 className="text-lg mt-2">Grow Your Assets</h1>
        <p className="">Choose a plan and get a fixed <br className="hidden md:block" /> profit, regardless of the coin price </p>
    </div>
    <div className="">
        <img src="/icon4.png" alt="all operations" className="w-12 h-12" />
        <h1 className="text-lg mt-2">All Operations</h1>
        <p className="">Perform different actions with the <br className="hidden md:block" /> available tokens in the app</p>
    </div>
    
</div>
            </div>
            {/* design section */}
            <div className="mt-10 md:mt-20 mb-5">
                <div className="flex items-center justify-between gap-5">
                    <h2 className="text-4xl md:text-6xl">Choose Your <br/> Exclusive Design</h2>
                    <span className="flex items-center gap-2">            
                        <ArrowLeft size={28}  />
                        <ArrowRight size={28}  />
                    </span>
                </div>
                <img src="/design-img.png" alt="design image" className="w-full mt-10 mb-5" />
                <span className="flex items-center gap-2 justify-center font-bold text-sm mt-5 cursor-pointer">
                    <h3 className="uppercase text-sm">show all designs</h3>
                    <ArrowRight size={20} />
                </span>
            </div>

        </div>
        <div className="">
                <img src="/img2.png" alt="feature image" className="w-full h-auto mb-5" />
            </div>

<div className="px-8 py-3 md:px-16">
            <img src="/faq-img.png" alt="faq image" className="w-800 h-auto mb-5" />
            </div>
</div>
    )
}

export default Features