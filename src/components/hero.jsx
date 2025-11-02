import logoUrl from 'url:../../img/user.png';
import {motion, spring} from "framer-motion";
function animate(value){
    return{
        hidden:{
        x:-100,
        opacity:0
    },
    visible:{
        x:0,
        opacity:1,
         transition:{duration:0.5,type:"spring",stiffness:55,delay:value}
    }
    }
}
export default function Hero(){
    return(
        <div className="w-full mx-auto px-2 py-10 mb-10 border-b border-neutral-800">
            <div className=" flex flex-wrap">
               <div className="w-full lg:w-1/2">
                <div className="flex flex-col items-center lg:items-start gap-2">
                     <motion.h1 
                    variants={animate(0.5)}
                    
                    initial="hidden"
                    animate="visible"               
                     className="text-5xl pb-15 lg:mt-16 bg-gradient-to-r from-neutral-500  to-cyan-800 text-transparent  bg-clip-text
                     ">Hrishikesh Bharadwaj</motion.h1>
                <motion.span 
                variants={animate(1)}
                    
                    initial="hidden"
                    animate="visible" 
                className="text-3xl bg-gradient-to-r from-pink-400 via-red-400  to-cyan-800 text-transparent  bg-clip-text">Front End Developer</motion.span>
                <motion.p 
                variants={animate(1.5)}
                    
                    initial="hidden"
                    animate="visible"
                className="text-xl bg-gradient-to-r from-white to-cyan-700 bg-clip-text text-transparent">
                  I’m a Computer Science and Engineering student from Assam Engineering College with a strong foundation in front-end development, currently strengthening my skills in full-stack technologies to build complete and efficient web solutions.
</motion.p>
                </div>
               </div>
               <div className="w-full lg:w-1/2 lg:p-10">
                <div className="flex justify-center items-center lg:justify-end mt-15 lg:mt-5 ">
                    <motion.img
                    initial={{x:100,opacity:0}}
                    animate={{x:0,opacity:1}}
                    transition={{duration:0.8,delay:2,type:spring,stiffness:70}}
                    className="h-60 w-60 rounded-3xl mb-3 lg:mb-50 " src={logoUrl}/>
                </div>
               </div>
            </div>
        </div>
    )
}