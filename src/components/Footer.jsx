import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
    return (
        <div className="py-10 px-4 bg-gray-900 flex flex-col gap-6 md:px-20 lg:px-32 overflow-hidden" id="Footer">
            <div className="flex flex-col gap-6 border-b-1 border-gray-700 py-6 md:flex-row justify-between items-start">
                <div className="w-full md:w-1/3">
                    <img src={assets.logo_dark} alt="" />
                    <p className="text-gray-400 mt-2 max-w-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe repellat sed aliquid ex dolores non adipisci laboriosam. Beatae dolorem, saepe aliquam exercitationem voluptatum in ab odio facere natus mollitia consectetur.</p>
                </div>

                <div className="w-full md:w-1/5">
                    <h1 className="text-lg font-semibold text-gray-300">Company</h1>
                    <ul className="mt-2 text-gray-400 flex flex-col gap-2 items-start">
                        <li><a href="#Header">Home</a></li>
                        <li><a href="#About">About us</a></li>
                        <li><a href="#Contact">Contact us</a></li>
                        <li><a href="#Testimonials">Testimonials</a></li>
                    </ul>
                </div>

                <div className="w-full md:w-1/3">
                    <h1 className="text-lg font-semibold text-gray-300">Subscribe to our newsletter</h1>
                    <p className="mt-2 text-gray-400 max-w-80">The latest news, articles, and resources, sent to your inbox weekly.</p>
                    <form className="flex gap-2 items-center justify-start mt-4">
                        <input className="px-3 py-2 bg-gray-700 text-gray-300 rounded outline-none border-none" type="text" name="email" placeholder="Enter your email" />
                        <button className="px-4 py-2 bg-blue-500 rounded border-none text-white">Subscribe</button>
                    </form>
                </div>
            </div>
            <p className="text-gray-500 text-center">Copyright 2024 © Sonu Kumar. All Right Reserved.</p>
        </div>
    )
}

export default Footer