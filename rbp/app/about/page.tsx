import { Stack } from "@/components/about/stack";
import { PrintButton } from "@/components/about/print-button";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata=createMetadata({title:"About",description:"Izham Haiqal’s experience, education and skills. Available for industrial training from 15 February to 30 July 2027.",path:"/about/"});
const experience=[
 ["Mar – Sep 2025","7-Eleven","Store Associate / Cashier","I handled payments, helped customers and restocked shelves during busy shifts."],
 ["2025","Inkspire Future","Project Leader · SULAM","I led our final-year community project at UiTM Rembau, assigned tasks to classmates and coordinated with lecturers and a vendor."],
 ["Jul – Sep 2024","Nasyrul Quran Complex","Administrative Intern","I organised records, prepared presentation slides and Instagram graphics, and set up audio and projection equipment for visiting groups."]
];
const education=[
 ["Oct 2025 – Present","UiTM Puncak Perdana","Bachelor of Information Science (Hons.) in Information System Management","CGPA 3.52"],
 ["2022 – 2025","UiTM Rembau","Diploma in Information Management","CGPA 3.43"],
 ["2021","SMK Bandar Baru Bangi","Sijil Pelajaran Malaysia",""]
];
const skills=[
 ["Programming","C++, PHP, JavaScript"],["Web development","HTML, CSS, React, Node.js, Wix"],
 ["Databases","MySQL, PostgreSQL, Supabase"],["Development & hosting","VS Code, Laragon, phpMyAdmin, Render"],
 ["Languages","Bahasa Melayu (native), English (intermediate)"],["Design & productivity","Microsoft Office, Canva, CapCut"]
];
export default function About(){
 return <main id="main-content">
  <div className="shell bio">
   <FadeIn className="bio-head">
    <div>
      <p className="kicker">About me</p>
      <h1>Izham <em>Haiqal.</em></h1>
      <p className="fullname">Muhammad Izham Haiqal bin Mohd Zamzuri</p>
      <p className="summary">I study Information Systems Management at UiTM Puncak Perdana in Selangor. I enjoy designing interfaces, organising data and writing C++ programs. I’m looking for a systems management internship where I can learn how a team runs and supports IT systems day to day.</p>
      <div className="links"><PrintButton/><Link className="quiet" href="/projects">My projects <ArrowUpRight size={16}/></Link></div>
    </div>
    <img src="/Portfolio2/profile-photo.webp" width="607" height="1080" alt="Izham at UiTM Puncak Perdana"/>
   </FadeIn>
   <div className="print-only">Industrial training · 15 February – 30 July 2027<br/>izhamhaiqal12@gmail.com · +60 10-204 9108 · github.com/Qalski · qalski.github.io/Portfolio2</div>
   {[experience,education].map((rows,i)=><section key={i} className="bio-part">
    <h2>{i?"Education":"Experience"}</h2>
    <div>{rows.map(([date,title,role,detail])=><article key={title}>
     <div><h3>{title}</h3><span>{date}</span></div><strong>{role}</strong>{detail && <p>{detail}</p>}
    </article>)}</div>
   </section>)}
   <section className="bio-part"><h2>Skills</h2><dl>{skills.map(([group,value])=><div key={group}><dt>{group}</dt><dd>{value}</dd></div>)}</dl></section>
   <div className="print-only"><h2>Projects</h2><p><strong>Debuk Shop</strong> · Built a bookstore catalogue, persistent cart and admin dashboard with HTML, CSS and JavaScript.</p>
   <p><strong>Foodle</strong> · Tested the ordering flow and documented bugs for a team café system built with React, Node.js and PostgreSQL.</p></div>
   <div className="playground"><Stack/></div>
  </div>
  <ContactCard/>
 </main>
}
