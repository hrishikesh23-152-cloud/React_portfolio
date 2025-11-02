import logoUrl from 'url:../../img/logo.png';
import {FaLinkedin} from "react-icons/fa";
import {FaGithub} from "react-icons/fa";
import {FaInstagram} from "react-icons/fa";
import {FaTwitter} from "react-icons/fa";




export default function Navbar(){
    
    
    
    return(
        <nav className="  mb-20 flex items-center justify-between ">
            <div className="flex items-center ">
            
                <img className="h-15 w-15" src={logoUrl}/>
            </div>
            <div className="flex items-center justify-center gap-3 text-3xl m-7 text-gray-600">
                <a href="https://github.com/hrishikesh23-152-cloud">
                 <FaGithub/>
                </a>
                <a href="https://www.instagram.com/rishy_314/">
                    <FaInstagram/>
                </a>
                <a href="https://www.linkedin.com/in/hbj04/">
                    <FaLinkedin/>
                </a>
                <a href="https://x.com/Hrishikesh79216">
                <FaTwitter/></a>
                
            </div>
        </nav>
    )
}