import { ArrowUp, ArrowUpRight, Github, MessageCircle } from "lucide-react";
import { FadeIn } from "@/components/ui/motion-primitives";
import { ContactButton } from "./contact-button";
import { ShaderFlow } from "../shaders/shader-flow";

export function ContactCard(){
  return <footer className="shell foot">
    <FadeIn className="callout">
      <ShaderFlow className="absolute inset-0 h-full w-full opacity-40" scale={3.4} fadeCx={.93} fadeCy={.6} fadeRy={1.15} colorLowA={[.04,.085,.082]} colorHighA={[.43,.72,.55]}/>
      <div><p className="kicker">Industrial training</p>
        <h2>Let’s <em>connect.</em></h2>
        <p>I’m looking for a systems management or web development placement from <strong>15 February to 30 July 2027.</strong></p>
        <a className="email" href="mailto:izhamhaiqal12@gmail.com">izhamhaiqal12@gmail.com <ArrowUpRight size={21}/></a>
      </div>
      <div className="social">
        <ContactButton/>
        <a href="https://github.com/Qalski"><Github size={17}/>GitHub<ArrowUpRight size={15}/></a>
        <a href="https://wa.me/60102049108"><MessageCircle size={17}/>WhatsApp<ArrowUpRight size={15}/></a>
      </div>
    </FadeIn>
    <div className="baseline"><span>© {new Date().getFullYear()} Izham Haiqal</span><span>Built with Next.js · Design adapted from React Bits Pro</span><a href="#main-content">Back to top <ArrowUp size={15}/></a></div>
  </footer>
}
