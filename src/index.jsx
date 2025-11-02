import React from "react";
import ReactDOM from "react-dom/client";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Abour from "./components/about";
import Tech from "./components/Technologies";
import Experience from "./components/experience";
import Project from "./components/project";
import Contact from "./components/contact";

function App(){
    return(
      <>
      <div className="selection:bg-blue-950 selection:text-gray-600">
       <div className="fixed top-0 left-0 right-0 h-full w-full -z-100">
         <div className="absolute inset-0 -z-10 h-scren w-screen items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
       </div>
      <div className="container mx-auto px-8">
        <Navbar></Navbar>
        <Hero></Hero>
        <Abour></Abour>
        <Tech></Tech>
        <Experience></Experience>
        <Project></Project>
        <Contact></Contact>
      </div>
      </div>
      
      </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App></App>)