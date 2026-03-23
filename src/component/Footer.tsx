const Footer: React.FC = () => {
    return(
        <div className="p-6 md:px-16 md:py-10">
            <footer className="flex flex-col md:flex-row md:items-center md:justify-between">
               {/* logo & title */}
        <div className="flex items-center mb-5  mt-10 md:mt-16">
            <img src="/logo.png" alt="logo" className="w-10 h-10" />
            <h1 className="text-xl  font-black uppercase ">Approx</h1>
        </div>
{/* desktop navlinks */}

        <ul className="uppercase text-sm text-[#3d3d3d] flex flex-col md:flex-row gap-6 mb-5 ">
            <li>wallet</li>
            <li>partnership</li>
            <li>developers</li>
            <li>features</li>
        </ul>

        <p className="text-lg text-[#9d9d9d]  mb-5"> Approx Inc. 2023</p>
            </footer>
        </div>
    )
}

export default Footer;