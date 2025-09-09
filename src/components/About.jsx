import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 200 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center mx-auto p-14 md:px-20 lg:px-32" id="About"
        >
            <h1 className="font-bold text-2xl sm:text-4xl mb-2">About <span className="font-light underline underline-offset-4 decoration-1">Our Brand</span></h1>
            <p className="text-gray-500 max-w-80 text-center mb-8">Passionate About Properties, Dedicated to Your Vision</p>

            <div className="flex flex-col md:flex-row items-center md:items-start md:gap-20">
                <img src={assets.brand_img} alt="" className="w-full sm:w-1/2 max-w-lg" />
                <div className="flex flex-col items-center mt-10 md:items-start">
                    <div className="grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28">
                        <div>
                            <h1 className="text-4xl font-medium">10+</h1>
                            <p className="text-gray-500 text-md">Years of Excellence</p>
                        </div>
                        <div>
                            <h1 className="text-4xl font-medium">12+</h1>
                            <p className="text-gray-500 text-md">Projects Completed</p>
                        </div>
                        <div>
                            <h1 className="text-4xl font-medium">20+</h1>
                            <p className="text-gray-500 text-md">Mn.Sq.Ft. Delivered</p>
                        </div>
                        <div>
                            <h1 className="text-4xl font-medium">25+</h1>
                            <p className="text-gray-500 text-md">Ongoing Projects</p>
                        </div>
                    </div>
                    <p className="text-gray-600 mt-10">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore fugit sed culpa vero beatae id maiores blanditiis natus iure, ut, quia laboriosam suscipit consequatur asperiores non? Ea molestiae obcaecati dolore. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quis, eius error laudantium numquam voluptas quisquam doloribus magni corporis harum. Doloribus rem optio ipsa tempore quos suscipit voluptates iusto nobis libero!</p>
                    <button className="bg-blue-500 rounded text-white px-6 py-2 mt-4">Learn more</button>
                </div>
            </div>
        </motion.div>
    )
}

export default About