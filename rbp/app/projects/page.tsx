import { Projects } from "@/components/projects/projects";
import { ContactCard } from "@/components/contact/contact-card";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({title:"Projects",description:"Five UiTM web projects and my role in each, from interface design to software testing.",path:"/projects/"});
export default function Work(){
  return <main id="main-content"><Projects/><ContactCard/></main>
}
