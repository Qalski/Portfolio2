import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { PortraitMorph } from "./portrait-morph";

const photo = "/Portfolio2/profile-photo.webp";
export function Hero(){
  return <section className="intro shell">
    <div>
      <FadeIn><p className="availability"><i/>Available for industrial training</p></FadeIn>
      <FadeIn delay={.09}><h1>Izham <em>Haiqal</em><span>.</span></h1></FadeIn>
      <FadeIn delay={.18}>
        <p className="role">Information Systems Management student at UiTM</p>
        <p className="summary">I build websites and test how they work, from a reader’s first click in a bookstore to the moment a café order reaches the kitchen.</p>
      </FadeIn>
      <FadeIn delay={.27} className="links">
        <a className="solid" href="#selected">Explore my work <ArrowDownRight size={18}/></a>
        <Link className="quiet" href="/about">About me <ArrowUpRight size={17}/></Link>
      </FadeIn>
    </div>
    <ScaleUnblur className="portrait">
      <div className="photo"><PortraitMorph srcA={photo} srcB={photo} alt="Izham Haiqal on campus at UiTM Puncak Perdana"/></div>
      <div className="locator"><MapPin size={14}/> Selangor, Malaysia</div>
    </ScaleUnblur>
  </section>;
}
