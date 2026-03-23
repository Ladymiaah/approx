import { ArrowUpRight } from "lucide-react";

const Questions: React.FC = () => {
    return(
        <div className="px-8 py-3 md:px-16">
            <h1 className="mt-10 text-2xl md:text-4xl">Have More Questions?</h1>
            <div className="flex flex-col md:flex-row mt-10  gap-5 w-full ">
                <div className="bg-[#000000]  w-full md:w-1/3 rounded-md p-4 md:p-8 ">
                    <h1 className="text-[#e7e7e7] mb-3 text-2xl ">Chat Support</h1>
                    <p className="text-[#353535] text-lg">24/7 chat supportavailable from our customer <br className="hidden md:block"/> service agents.</p>
                    <img src="/icon7.png" alt="chat support" className="w-16 h-12 mt-30 mb-5 " />
                </div>
                <div className="bg-[#000000] text-[#b1b1b1] w-full md:w-1/3 rounded-md p-4 md:p-8 ">
                <span className="flex items-center gap-2 text-[#e7e7e7] mb-3">
                    <h1 className="  text-2xl">Email Us</h1>
                    <ArrowUpRight size={28}  />
                    </span>
                    <p className="text-[#353535] text-lg">Is it more convenient to ask a question by email ? <br className="hidden md:block"/>
                    We'll answer any question you may have.</p>
                    <img src="/icon5.png" alt="chat support" className="w-16 h-12 mt-30 mb-5 " />
                </div>
                <div className="bg-[#000000] w-full md:w-1/3 rounded-md p-4 md:p-8 ">
                    <h1 className=" text-[#e7e7e7] mb-3 text-2xl ">Community</h1>
                    <p className="text-[#353535] text-lg ">2Connect with like-minded cryptocurrency people <br className="hidden md:block"/> in our groups on popular social platforms</p>
                    <img src="/icon6.png" alt="chat support" className="w-42 h-12 mt-30 mb-5 " />
                </div>
            </div>
        </div>
    )
}

export default Questions;