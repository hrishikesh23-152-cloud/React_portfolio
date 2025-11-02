import {RiReactjsLine} from "react-icons/ri";
import {FaNodeJs} from "react-icons/fa";
import {SiMongodb} from "react-icons/si";
import { SiCplusplus } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { TbBrandFramerMotion } from "react-icons/tb";
import { easeInOut, motion,spring } from "framer-motion";
function animate(value){
    return{
        hidden:{
        y:-10,
        opacity:1
    },
    visible:{
        y:[10,-10],
        opacity:1,
         transition:{duration:1,repeat:Infinity,type:"spring",stiffness:95,delay:value,repeatType:"reverse",easeInOut:"linear"}
    }
    }
}

export default function Tech(){
    return(
        <div className="border-b pb-24 border-neutral-800">
            
                <motion.h1
                whileInView={{y:0,opacity:1}}
                initial={{y:-100,opacity:0}}
                transition={{delay:0.5,duration:0.5,type:"spring",stiffness:75}}
                className="text-4xl text-center bg-gradient-to-r from-cyan-600 via-pink-400  to-red-300 text-transparent  bg-clip-text mb-20">Technologies</motion.h1>
            <motion.div
            initial={{x:-100,opacity:0}}
            whileInView={{x:0,opacity:1}}
            transition={{delay:0.5,duration:0.5,type:"spring",stiffness:70}}
            className="flex justify-center items-center flex-wrap gap-6">
                <motion.div 
                variants={animate(1)}
                    
                    initial="hidden"
                    animate="visible" 
                className=" rounded-2xl border-3 border-neutral-900 p-2">
                    <RiReactjsLine 
                      
                    className="text-6xl  text-cyan-300 "/>
                </motion.div>
                 <motion.div
                 variants={animate(1.5)}
                    
                    initial="hidden"
                    animate="visible" 
                 className=" rounded-2xl border-3 border-neutral-900 p-2">
                    <FaNodeJs className="text-6xl  text-green-400 "/>
                </motion.div>
                  <motion.div
                 variants={animate(1)}
                    
                    initial="hidden"
                    animate="visible" 
                 className=" rounded-2xl border-3 border-neutral-900 p-2">
                    <RiTailwindCssFill className="text-6xl  text-green-400 "/>
                </motion.div>
                 <motion.div
                 variants={animate(1.5)}
                    
                    initial="hidden"
                    animate="visible" 
                 className=" rounded-2xl border-3 border-neutral-900 p-2">
                    <TbBrandFramerMotion className="text-6xl  text-cyan-500 "/>
                </motion.div>
                 <motion.div 
                 variants={animate(1)}
                    
                    initial="hidden"
                    animate="visible" 
                 className=" rounded-2xl border-3 border-neutral-900 p-2">
                    <SiMongodb className="text-6xl  text-green-400 "/>
                </motion.div>
                
                <motion.div 
                 variants={animate(1.5)}
                    
                    initial="hidden"
                    animate="visible" 
                 className=" rounded-2xl border-3 border-neutral-900 p-2">
                    <SiCplusplus className="text-6xl  text-cyan-300 "/>
                </motion.div>
            </motion.div>
        </div>
    )
}