import React from "react";
import { assets, testimonialsData } from "../assets/assets";
import { motion } from "framer-motion";
const Testimonials = () => {
    return (
        <motion.div 
            initial={{ opacity: 0, x: 200 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center mx-auto py-10 lg:px-32 overflow-hidden" id="Testimonials"
        >
            <h1 className="font-bold text-2xl sm:text-4xl mb-2">Customer <span className="font-light underline underline-offset-4 decoration-1">Testimonials</span></h1>
            <p className="text-gray-500 max-w-80 text-center mb-8">Real Stories from Those Who Found Home with Us</p>

            <div className="flex flex-wrap justify-center gap-8">
                {
                    testimonialsData.map((item, index) => (
                        <div key={index} className="px-8 py-12 rounded border border-gray-200 shadow-lg max-w-[340px]">
                            <img className="mx-auto mb-4" src={item.image} alt="" />
                            <h1 className="text-xl font-semibold text-gray-800 text-center">{item.name}</h1>
                            <h3 className="text-sm text-gray-500 mb-4 text-center">{item.title}</h3>
                            <div className="flex justify-center gap-1 mb-2">
                                {
                                    Array.from({ length: item.rating }).map((_, i) => (
                                        <img key={i} src={assets.star_icon} />
                                    ))
                                }
                            </div>
                            <p className="text-center text-gray-500">{item.text}</p>
                        </div>
                    ))
                }
            </div>
        </motion.div>
            
    )
}

export default Testimonials