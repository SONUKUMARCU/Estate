import React from "react";
import { motion } from "framer-motion";

const Contact = () => {

    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "c792328e-5d25-4cc6-8f39-057a92bfd302");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("");
            alert("Thanks for contacting us. We will get back to you soon.");
            event.target.reset();
        } else {
            console.log("Error", data);
            alert("There was an error. Please try again later.");
            setResult();
        }
    };


    return (
        <motion.div
            initial={{ opacity: 0, x: -200 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center mx-auto py-16 lg:px-32" id="Contact"
        >
            <h1 className="font-bold text-2xl sm:text-4xl mb-2">Contact <span className="font-light underline underline-offset-4 decoration-1">With Us</span></h1>
            <p className="text-gray-500 max-w-80 text-center mb-8">Ready to Make a Move? Let’s Build Your Future Together</p>

            <form onSubmit={onSubmit} className="max-w-2xl">
                <div className="w-1/2 inline-block p-4">
                    <label className="text-gray-600" htmlFor="name">Your Name</label>
                    <input required className="px-4 py-3 rounded w-full border border-gray-300 mt-2" type="text" name="name" placeholder="Your Name" />
                </div>
                <div className="w-1/2 inline-block p-4">
                    <label className="text-gray-600" htmlFor="email">Your Email</label>
                    <input required className="px-4 py-3 rounded w-full border border-gray-300 mt-2" type="text" name="email" placeholder="Your Email" />
                </div>
                <div className="px-4">
                    <label className="text-gray-600" htmlFor="message">Message</label>
                    <textarea required className="w-full mt-2 px-3 py-2 rounded border border-gray-300 resize-none" rows={8} name="message" placeholder="Message"></textarea>
                </div>
                <div className="flex justify-center">
                    <button type="submit" className="bg-blue-600 rounded text-white px-10 py-2 mt-4 cursor-pointer">{result ? result : "Send Message"}</button>
                </div>
            </form>
        </motion.div>
    )
}

export default Contact