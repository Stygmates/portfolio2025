"use client"

import Image from "next/image";
import EmailIcon from '@mui/icons-material/Email';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import DescriptionIcon from '@mui/icons-material/Description';
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function AboutMe() {
    const texts = [" Build ", " Deploy "," Break ", " Fix ", " Do "];

    const [index, setIndex] = useState(0);

    useEffect(() => {
      const timer = setInterval(() => {
        setIndex((i) => (i + 1) % texts.length);
      }, 2000); // Change text every 2s
      return () => clearInterval(timer);
    }, [texts.length]);

    return(
    <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 5}} className="flex flex-col items-center justify-center min-h-screen px-8 pt-16 gap-4">
     <div className="text-5xl font-bold text-center">Hello world,<br/>I&apos;m <span className="text-blue-400">Tan Dat</span>.
        <AnimatePresence mode="wait" >
        <motion.div className="inline" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1, repeat: Infinity }}>|</motion.div>
        </AnimatePresence></div>
        <div className="text-3xl font-bold">I
        <AnimatePresence mode="wait" >
            <motion.div className="inline text-blue-400" key={texts[index]}initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}>{texts[index]}</motion.div>
        </AnimatePresence>
        stuff.</div>
        <p className="text-lg text-gray-400 text-center max-w-2xl leading-relaxed">
            I&apos;m a software developer and solutions engineer from Strasbourg, France. I build apps, mainly with
            <Image src="/rust.svg" alt="Rust" width={24} height={24} className="inline align-text-bottom mx-1"/>and
            <Image src="/nextjs.svg" alt="Next.js" width={24} height={24} className="inline align-text-bottom mx-1"/>, and I help teams turn technical products into solutions that fit their needs.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
            <a href="mailto:admin@tdtruong.com" className="flex items-center gap-2 rounded-md px-5 py-3 font-bold bg-blue-400 text-gray-950 hover:brightness-110"><EmailIcon fontSize="small" /> Say hi!</a>
            <a href="#experience" className="flex items-center gap-2 border border-solid border-blue-400 rounded-md px-5 py-3 font-bold text-blue-400 hover:brightness-125"><ArrowDownwardIcon fontSize="small" /> See my work</a>
            <div className="flex items-stretch border border-solid border-blue-400 rounded-md font-bold text-blue-400 overflow-hidden">
                <span className="flex items-center gap-2 pl-5 pr-3 py-3"><DescriptionIcon fontSize="small" /> CV</span>
                <a href="/cv-tan-dat-truong-en.pdf" target="_blank" rel="noopener noreferrer" aria-label="Download CV in English" className="flex items-center px-3 border-l border-blue-400 hover:bg-blue-400 hover:text-gray-950 transition-colors">EN</a>
                <a href="/cv-tan-dat-truong-fr.pdf" target="_blank" rel="noopener noreferrer" aria-label="Télécharger le CV en français" className="flex items-center px-3 border-l border-blue-400 hover:bg-blue-400 hover:text-gray-950 transition-colors">FR</a>
            </div>
        </div>
    </motion.div>)
}
