import { projects } from "../../utilities/exp"
import { motion,spring } from "framer-motion"
export default function Project(){
    return(
        <div className="border-b border-neutral-900 pb-5">
            <motion.h1 
            whileInView={{y:0,opacity:1}}
                initial={{y:-100,opacity:0}}
                transition={{delay:0.5,duration:0.5,type:"spring",stiffness:75}}
            className="text-center text-4xl bg-linear-to-r from-pink-600 to to-blue-800 text-transparent bg-clip-text my-20">Projects</motion.h1>
            <div>
                {projects.map((value)=>{
                    return(
                        <div className="flex flex-wrap mb-10  mx-auto lg:justify-center gap:10px" key={value.id}>
                           <motion.div 
                             whileInView={{x:0,opacity:1}}
                                                 initial={{x:-100,opacity:0}}
                                                 transition={{delay:0.5,duration:0.4,type:spring,stiffness:95}}
                           className="w-full lg:w-1/3 flex sm:justify-center lg:justify-start">
                             <img 
                              
                                                
                             className="h-[200px] w-[200px] rounded-3xl hover:brightness-90 hover:scale-105 transition-transform duration-500 shadow-cyan-500 shadow-sm justify-center" src={value.image}/>
                             
                           </motion.div>
                           <motion.div 
                           whileInView={{x:0,opacity:1}}
                                                 initial={{x:100,opacity:0}}
                                                 transition={{delay:0.5,duration:0.4,type:spring,stiffness:95}}
                           className="w-full lg:w-1/2 lg:ml-10">
                            <div className="bg-gradient-to-r from-red-400 to bg-cyan-600 text-transparent bg-clip-text text-xl mt-5">{value.id}.{value.title}</div>
                            <div className="text-neutral-500 text-xl">{value.info}</div>
                           </motion.div>
                            </div>
                    )
                })}
            </div>
        </div>
    )
}