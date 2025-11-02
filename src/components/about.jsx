import logoUrl from 'url:../../img/hacker.png';
import { motion, spring } from 'framer-motion';
export default function Abour(){
    return(
        <div className="mb-30 border-b border-neutral-800">
            <h1 className="text-4xl text-white text-center my-20" >About
            <span className="bg-gradient-to-r from-red-400 to bg-cyan-600 text-transparent bg-clip-text text-4xl p-2">Me</span>
            </h1>
            <div className="flex flex-wrap">
                <div className="w-full lg:w-1/2 lg:p-8">
                <div className="flex  justify-center lg:justify-start">
                    <motion.img 
                    whileInView={{x:0,opacity:1}}
                    initial={{x:-100,opacity:0}}
                    transition={{delay:0.5,duration:0.5,type:spring,stiffness:85}}
                    className="h-[350] w-[350] mb-10 rounded-4xl shadow-sm-" src={logoUrl}/>
                </div>
                </div>
                <div className="w-full lg:w-1/2 px-2">
                    <div className="flex justify-center  lg:justify-start">
                        <motion.p 
                        whileInView={{x:0,opacity:1}}
                    initial={{x:100,opacity:0}}
                    transition={{delay:1,duration:0.5,type:spring,stiffness:85}}
                        className='text-xl bg-gradient-to-r from-white to-cyan-700 bg-clip-text text-transparent mt-2 py-8'>
                            A highly motivated Computer Science and Engineering student from Assam Engineering College with a strong passion for exploring the cutting edge of AI. Driven by a curiosity for new AI tools and techniques, I am actively developing skills in machine learning, data science, and data analysis, and have strong fundamentals in web development. I am eager to learn and contribute to the advancement of innovative AI solutions.
                        </motion.p>
                    </div>
                </div>
            </div>
        </div>
    )
}
 