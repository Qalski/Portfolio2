import { Hero } from "@/components/hero/hero";
import { Projects } from "@/components/projects/projects";
import { ContactCard } from "@/components/contact/contact-card";

export default function Home(){
  return <main id="main-content"><Hero/><Projects featured/><ContactCard/></main>
}
