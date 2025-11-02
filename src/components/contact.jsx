import { contactInfo } from "../../utilities/exp"
import { motion } from "framer-motion";
export default function Contact(){
    return(
        <div className="border-b border-neutral-800 pb-20">
            <motion.h1 
              whileInView={{y:0,opacity:1}}
                initial={{y:-100,opacity:0}}
                transition={{delay:0.5,duration:0.5,type:"spring",stiffness:75}}
            className="text-center text-4xl bg-linear-to-r from-pink-600 to to-blue-800 text-transparent bg-clip-text my-20">Contact</motion.h1>
           <motion.div 
             whileInView={{y:0,opacity:1}}
                initial={{y:100,opacity:0}}
                transition={{delay:0.5,duration:0.5,type:"spring",stiffness:75}}
           className="text-neutral-500 text-xl gap-2 flex flex-col items-center">
             <p>{contactInfo.location}</p>
            <p>{contactInfo.email}</p>
            <p>{contactInfo.phone}</p>
           </motion.div>
        </div>
    )
}