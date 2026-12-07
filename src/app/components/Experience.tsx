"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import LinkIcon from '@mui/icons-material/Link';

export default function Experience(){
    return (<div id="experience" className="flex flex-col items-center justify-center mt-24 md:mt-32 px-4 scroll-mt-16">
        <div className="text-5xl font-bold">Experience</div>
        <ExperienceTabs/>
        </div>);
}

type ExperienceItem = {
    jobTitle: string;
    duration: string;
    description: string[];
    link?: string;
    image?: string;
};

const experienceItems: Record<string, ExperienceItem> = {
    Pratic: {
        jobTitle: "Founder & Software Engineer at Pratic'",
        duration: "2025 - 2026",
        link: "https://pratic.tdtruong.com/",
        image: "/pratic.png",
        description: [
            "Founded and built Pratic', a SaaS booking and practice-management platform for independent paramedical practitioners in Luxembourg, owning product, architecture and delivery end to end.",
            "Ran product demos with practitioners, turned their feedback into a prioritized roadmap, and designed the business model (free trial, then a flat monthly subscription with no transaction fees).",
            "Built the backend in Rust (Actix, Diesel, PostgreSQL/PostGIS) and the frontend in Vue 3 with TypeScript, deployed on Railway and Supabase with Sentry monitoring.",
            "Integrated Stripe Connect (in-practice QR checkout paid directly to the practitioner) and Stripe Billing subscriptions driven by webhooks, plus Firebase authentication with Google login.",
            "Shipped an asynchronous email pipeline (RabbitMQ, Resend, Tera) for booking confirmations and automatic 24h reminders to reduce no-shows."
        ]
    },
    IGBMC: {
        jobTitle: "Software developer",
        duration: "September 2021 - May 2025",
        description: [
            "Lead the development of two fullstack applications for biological data management, integrating unit tests, containerization, and CI/CD.",
            "Coordinated UI design with a web agency, writing a functional specification and delivering a Figma prototype.",
            "Co-mentored two interns, providing training and integration into projects.",
            "Created RESTful APIs in Rust (Actix, Diesel, PostgreSQL) following OpenAPI, with a frontend in Next.js, and features like live updates using websockets, processing batches and email notifications",
            "Managed frontend (Storybook) and backend (Rustdoc) documentation to ensure consistency and accessibility."
        ]
    },
    Davidson: {
        jobTitle: "Software Engineer consultant working for Euro Information Presse",
        duration: "September 2019 - July 2021",
        description: [
            "Maintained and added new features such as Android/IOS In-App subscriptions to the user profiles and the orders of the Ebra Group's news websites such as \"Les Dernières Nouvelles d'Alsace\" or \"Le Progrès\" resulting in over 1,000 In-App subscriptions in the first month.",
            "Added security features to the frontend like CSRF protection or reCAPTCHA."
        ]
    },
    "IGBMC Internships": {
        jobTitle: "Continuous Integration Intern",
        duration: "Summer 2017 and Summer 2018",
        description: [
          "Summer 2018: Developed a Continuous Integration tool similar to TravisCI, in Crystal.",
          "Summer 2017: Developed an application in Python to manage and visualize images acquired by their microscope."
        ]
    },
}

function ExperienceTabs() {
    const [activeTab, setActiveTab] = useState<string>("Pratic")
  
    const handleTabClick = (tab: keyof typeof experienceItems) => {
      setActiveTab(tab)
    }
  
    return (
      <div className="w-full max-w-3xl mx-auto mt-8 min-h-200 md:min-h-100">
        <div className="flex space-x-4 border-b mb-4">
          {Object.keys(experienceItems).map((key) => (
            <button
              key={key}
              onClick={() => handleTabClick(key as keyof typeof experienceItems)}
              className={`py-2 px-4 text-sm ${
                activeTab === key
                  ? "border-b-2 border-blue-400 text-blue-400 font-bold"
                  : " hover:text-blue-400"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
  
        <div className="mx-8">
          <h3 className="text-xl font-semibold">{experienceItems[activeTab].jobTitle}</h3>
          <p className="text-sm text-gray-500 mb-4">{experienceItems[activeTab].duration}</p>
          {experienceItems[activeTab].link && (
            <a href={experienceItems[activeTab].link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-400 hover:brightness-125 mb-4">
              <LinkIcon fontSize="small" /> {experienceItems[activeTab].link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          )}
          <motion.ul key={activeTab} initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 1}} className="list-disc pl-5 space-y-2">
            {experienceItems[activeTab].description.map((desc, index) => (
              <li key={index}>{desc}</li>
            ))}
          </motion.ul>
          {experienceItems[activeTab].image && (
            <motion.a key={`${activeTab}-image`} href={experienceItems[activeTab].link} target="_blank" rel="noopener noreferrer" initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 1}} className="block mt-6">
              <Image src={experienceItems[activeTab].image} alt={`Preview of ${activeTab}`} width={1440} height={900} className="rounded-md border border-gray-700 hover:border-blue-400 transition-colors" />
            </motion.a>
          )}
        </div>
      </div>
    )
  }