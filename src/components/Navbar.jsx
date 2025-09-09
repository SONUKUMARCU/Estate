import React, { useState } from "react";
import { assets } from "../assets/assets.js"

const Navbar = () => {
    
    const [showMobile, setShowMobile] = useState(false);


    return (
        <div className="absolute top-0 left-0 w-full z-10">
            <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
                <img src={assets.logo} alt="" className="" />
                <ul className="hidden md:flex gap-7 text-white transition-all duration-500">
                    <a href="#Header" className="cursor-pointer hover:text-gray-500">Home</a>
                    <a href="#About" className="cursor-pointer hover:text-gray-500">About</a>
                    <a href="#Projects" className="cursor-pointer hover:text-gray-500">Projects</a>
                    <a href="#Testimonials" className="cursor-pointer hover:text-gray-500">Testimonials</a>
                </ul>
                <button className="cursor-pointer hidden md:block px-8 py-2 bg-white rounded-full">Sign up</button>
                <img src={assets.menu_icon} alt="" className="md:hidden w-7" onClick={()=> setShowMobile(true)}/>
            </div>

            {/* // mobile menu */}

            <div className={`md:hidden ${showMobile ? "fixed w-full" : "w-0 h-0"} top-0 right-0 bottom-0 overflow-hidden bg-white transition-all duration-100 ease-in-out`}>
                <div className="justify-self-end p-6 cursor-pointer">
                    <img 
                        src={assets.cross_icon} alt="" className="w-6"
                        onClick={()=>setShowMobile(false)}
                    />
                </div>
                <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
                    <a onClick={()=> setShowMobile(false)} href="#Header">Home</a>
                    <a onClick={()=> setShowMobile(false)} href="#About">About</a>
                    <a onClick={()=> setShowMobile(false)} href="#Projects">Projects</a>
                    <a onClick={()=> setShowMobile(false)} href="#Testimonials">Testimonials</a>
                </ul>
            </div>
        </div>
    )
}

export default Navbar