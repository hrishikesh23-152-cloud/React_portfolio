import { exp } from "../../utilities/exp"
import { motion,spring } from "framer-motion"
export default function Experience(){
    return(
        <div className="border-b border-neutral-900">
            <motion.h1 
             whileInView={{y:0,opacity:1}}
                initial={{y:-100,opacity:0}}
                transition={{delay:0.5,duration:0.5,type:"spring",stiffness:75}}
            className="text-4xl bg-linear-to-r from-pink-600 to to-blue-800 text-transparent bg-clip-text my-20 text-center">Experience</motion.h1>
            <div>
                {exp.map((experience)=>{
                   return(
                     <div key={experience.id} className="mb-8 flex flex-wrap lg:justify-center  mx-auto">
                        
                           <div className="w-full lg:w-1/3">
                             <motion.p
                             whileInView={{x:0,opacity:1}}
                    initial={{x:-100,opacity:0}}
                    transition={{delay:0.5,duration:0.5,type:spring,stiffness:85}}
                             className=" text-white mb-2">{experience.year}</motion.p>
                           </div>
                        <motion.div 
                        whileInView={{x:0,opacity:1}}
                    initial={{x:100,opacity:0}}
                    transition={{delay:0.5,duration:0.5,type:spring,stiffness:85}}
                        className="w-full lg:w-1/2">
                            <p className="text-neutral-500 text-xl mb-2">{experience.experience}</p>
                        </motion.div>
                        
                    </div>
                   )
                })}
            </div>
        </div>
    )
}