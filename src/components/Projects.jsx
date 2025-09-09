    import React, { useEffect, useState } from "react";
    import { assets, projectsData } from "../assets/assets";
    import { motion } from "framer-motion";

    const Projects = () => {

        const [currentIndex, setCurrentIndex] = useState(0);
        const [currentCard, setCurrentCard] = useState(1);

        const nextCard = () => {
            setCurrentIndex((prev) => (prev + 1) % projectsData.length)
        }

        const prevCard = () => {
            setCurrentIndex((prev) => prev === 0 ? projectsData.length - 1 : prev - 1);
        }


        useEffect(()=>{
            const updateCardToShow = () =>{
                if(window.innerWidth >= 1024){
                    setCurrentCard(projectsData.length)
                }else if(window.innerWidth >= 640){
                    setCurrentCard(4)
                }
                else{
                    setCurrentCard(1)
                }
            };
            updateCardToShow();

            window.addEventListener("resize", updateCardToShow);
            console.log(currentCard , currentIndex)


            return () => {
                window.removeEventListener("resize", updateCardToShow);
            };  


        },[])


        return (
            <motion.div 
                initial={{ opacity: 0, x: -200 }}
                transition={{ duration: 1 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center mx-auto p-14 md:px-20 lg:px-32" id="Projects"
            >
                <h1 className="font-bold text-2xl sm:text-4xl mb-2">Projects <span className="font-light underline underline-offset-4 decoration-1">Completed</span></h1>
                <p className="text-gray-500 max-w-80 text-center mb-8">Crafting Spaces, Building Legacies—Explore Our Portfolio</p>

                {/* Slider button  */}

                <div className="flex justify-end w-full">
                    <button onClick={prevCard} className="cursor-pointer p-3 mr-2 bg-gray-300 rounded" aria-label="Previous Project">
                        <img src={assets.left_arrow} alt="Previous" />
                    </button>
                    <button onClick={nextCard} className="cursor-pointer p-3 bg-gray-300 rounded" aria-label="Next Project">
                        <img src={assets.right_arrow} alt="Next" />
                    </button>
                </div>


                {/* Slider Images */}

                <div className="overflow-hidden mt-5">
                    <div
                        className="flex gap-8 transition-transform duration-500 ease-in-out snap-x snap-mandatory"
                        // style={{ transform: `translateX(-${(currentIndex * 100) / currentCard}%)`}}
                        style={{transform : `translateX(${(currentIndex * -100) / currentCard}%)`}}
                    >   
                        {
                            projectsData.map((item, index) => (
                                <div 
                                    className="relative flex-shrink-0 w-full sm:w-1/4" key={index}
                                >
                                    <img className="mb-14 w-full h-auto" src={item.image} alt="" />
                                    <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                                        <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-md">
                                            <h1 className="text-xl font-semibold">{item.title}</h1>
                                            <p className="text-gray-500">{item.price} | {item.location}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </motion.div>
        )
    }

    export default Projects