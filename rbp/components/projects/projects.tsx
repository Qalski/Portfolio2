import Link from "next/link";
import { ArrowUpRight, ArrowRight, Github, Atom, Plus, Disc3, ChevronDown, Utensils, ShoppingBag, Compass } from "lucide-react";
import { FadeIn } from "@/components/ui/motion-primitives";

const work = [
  {
    id:"debuk", name:"Debuk Shop", type:"Individual project", role:"Web development",
    summary:"A bookstore prototype where readers can browse a catalogue, filter titles and keep a cart between visits.",
    contribution:"I built the storefront and admin dashboard in VS Code. I used localStorage to keep the demo cart in the browser, so a reader can refresh a page without losing their selections.",
    tryIt:"Add a book to the cart, refresh the page and check that the book is still there.",
    tools:["HTML","CSS","JavaScript","localStorage"],
    live:"https://qalski.github.io/IZHAMHAIQAL_IDV_566/index.html", repo:"IZHAMHAIQAL_IDV_566"
  },
  {
    id:"foodle", name:"Foodle", type:"Team project · In progress", role:"Software testing",
    summary:"A café system that connects QR table orders with kitchen tickets, billing, stock and sales reports.",
    contribution:"My role in the IMS552 team is to test the ordering flow and document bugs. I describe what happened, what I expected and the steps that led to the issue so a teammate can reproduce it.",
    tryIt:"The hosted demo starts with café registration. The GitHub README also explains how to run the local build.",
    tools:["React","Node.js","PostgreSQL","Render"],
    live:"https://foodlesystem-unfinished.onrender.com/",repo:"FOODLESystem-Unfinished-"
  },
  {
    id:"clinic", name:"Science Clinic+", type:"Team project", role:"Homepage & navigation",
    summary:"An education website for students comparing science classes, one-to-one coaching and SPM workshops.",
    contribution:"I built the homepage and navigation bar. I organised the three types of classes together so students could compare the options before opening the services page.",
    tryIt:"Explore the classes on the homepage, then follow the navigation to the services page.",
    tools:["HTML","CSS","JavaScript","HTML5 Audio"],
    live:"https://qalski.github.io/PROJECTGROUPDIPLOMA/home",repo:"PROJECTGROUPDIPLOMA"
  },
  {
    id:"imd", name:"IMD318 Personal Website", type:"Individual project", role:"Web design",
    summary:"My first website, built during my diploma to share photographs, milestones and favourite songs.",
    contribution:"I grouped personal stories, a map, galleries and music into separate pages with a shared menu. I used the browser’s audio player so visitors could listen directly on the site.",
    tryIt:"Open the gallery or listen to a track on the favourite songs page.",
    tools:["HTML","CSS","JavaScript","Google Fonts"],
    live:"https://qalski.github.io/IMD318/index.html",repo:"IMD318"
  },
  {
    id:"blog", name:"ACblog", type:"Individual project", role:"Content design",
    summary:"An Assassin’s Creed fan site that pairs game reviews with the historical periods behind them.",
    contribution:"I used Wix to organise reviews and timelines around antiquity, the Crusades and the Renaissance. This gives readers a way to browse by historical setting.",
    tryIt:"Pick a period and explore the games set in that era.",
    tools:["Wix","Information architecture"],
    live:"https://izhamhaiqal12.wixsite.com/acblog",repo:""
  }
];

function Cover({id}:{id:string}){
  return <div aria-hidden="true" className={"art "+id}>
    {id==="debuk" && <div className="books">
      <div className="volume first"/><div className="volume second"/>
      <div className="volume front"><small>THE BOOKSTORE</small><b>Debuk<br/>Shop.</b><ShoppingBag size={24}/></div>
    </div>}
    {id==="foodle" && <div className="tickets">
      {["New","In kitchen","Ready"].map((state,i)=><div key={state}><span><Utensils size={17}/>Foodle</span>
      <b>Table 0{[4,7,2][i]}</b><i/><i/><i/><small>{state}</small></div>)}
    </div>}
    {id==="clinic" && <div className="atom"><Atom size={172} strokeWidth={.65}/><b>Science<br/>Clinic<Plus/></b></div>}
    {id==="imd" && <div className="record"><div/><b>IMD318<Disc3 size={24}/><small>PERSONAL COLLECTION</small></b></div>}
    {id==="blog" && <div className="chronicle"><Compass size={150} strokeWidth={.55}/><b>ACblog</b></div>}
  </div>
}

export function Projects({featured=false}:{featured?:boolean}){
 const items=featured?work.slice(0,2):work;
 const Title=featured?"h2":"h1";
 return <section id="selected" className={"shell collection "+(featured?"featured":"all")}>
  <FadeIn className="section-head">
    <div><p className="kicker">{featured?"Project highlights":"Portfolio archive"}</p>
    <Title>{featured?"Selected":"All"} <em>work.</em></Title></div>
    {featured ? <Link className="quiet" href="/projects">All five projects <ArrowRight size={17}/></Link> :
     <a className="quiet" href="https://github.com/Qalski?tab=repositories">GitHub repositories <ArrowUpRight size={16}/></a>}
  </FadeIn>
  <div className="work-grid">
  {items.map((p,i)=><FadeIn key={p.id} delay={.08*(i%2)}>
    <article className="work-card">
      <a href={p.live} aria-label={"Visit "+p.name} target="_blank" rel="noreferrer"><Cover id={p.id}/></a>
      <div className="work-body">
        <p className="micro">{p.type}</p>
        <h3><a href={p.live} target="_blank" rel="noreferrer">{p.name} <ArrowUpRight size={22}/></a></h3>
        <p>{p.summary}</p>
        <ul>{p.tools.map(tool=><li key={tool}>{tool}</li>)}</ul>
        <details><summary>My role · {p.role} <ChevronDown size={17}/></summary><p>{p.contribution}</p><p>{p.tryIt}</p></details>
        <div className="work-actions"><a href={p.live} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={16}/></a>
        {p.repo && <a href={"https://github.com/Qalski/"+p.repo} target="_blank" rel="noreferrer"><Github size={15}/>Source code</a>}</div>
      </div>
    </article>
  </FadeIn>)}
  </div>
 </section>
}
