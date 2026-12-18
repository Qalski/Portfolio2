import { ArrowRight, BookOpen, Utensils, FlaskConical, Music, Layers } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";

/**
 * Project imagery below is mockup-only. All visuals are sourced from
 * Dribbble and credit belongs to the original creators on dribbble.com.
 * Replace these with your own work before shipping.
 */

type Project = {
  id: string;
  href: string;
  source: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageClass: string;
  image: string;
  imageAlt: string;
};

const PROJECTS: Project[] = [
{
  icon: BookOpen,
  "id": "debuk",
  "iconLabel": "Debuk Shop",
  "title": "A bookstore where readers can filter books, fill a cart and pick up where they left off.",
  "description": "I built the catalogue, shopping cart and admin dashboard in HTML, CSS and JavaScript. The browser saves the cart between visits.",
  "meta": "Individual web project",
  "href": "https://qalski.github.io/IZHAMHAIQAL_IDV_566/index.html",
  "source": "https://github.com/Qalski/IZHAMHAIQAL_IDV_566",
  "image": "https://cdn.dribbble.com/userupload/46128964/file/b92b9d268dd928642ca94bd49e32923a.jpg?resize=752x497&vertical=center",
  "imageClass": "aspect-[752/497]",
  "imageAlt": "RBP template illustration for Debuk Shop"
},
{
  icon: Utensils,
  "id": "foodle",
  "iconLabel": "Foodle",
  "title": "From QR table orders to kitchen tickets.",
  "description": "I test ordering, billing and stock updates for our IMS552 group project. I document bugs so my teammates can reproduce them.",
  "meta": "Group project · In progress",
  "href": "https://foodlesystem-unfinished.onrender.com/",
  "source": "https://github.com/Qalski/FOODLESystem-Unfinished-",
  "image": "https://cdn.dribbble.com/userupload/24599416/file/original-1ae5075dcd129aebb16bdbca24b41ac7.png?resize=1024x768&vertical=center",
  "imageClass": "aspect-4/3",
  "imageAlt": "RBP template illustration for Foodle"
},
{
  icon: FlaskConical,
  "id": "science",
  "iconLabel": "Science Clinic+",
  "title": "Helping SPM students find the right science class.",
  "description": "I built the homepage and navigation for our group site, connecting students to online classes, private coaching and workshops.",
  "meta": "Diploma web project",
  "href": "https://qalski.github.io/PROJECTGROUPDIPLOMA/home",
  "source": "https://github.com/Qalski/PROJECTGROUPDIPLOMA",
  "image": "https://cdn.dribbble.com/userupload/47357856/file/75841fa59f32f05ca6c5ddf02d08dfe6.png?resize=1024x768&vertical=center",
  "imageClass": "aspect-4/3",
  "imageAlt": "RBP template illustration for Science Clinic+"
},
{
  icon: Music,
  "id": "imd318",
  "iconLabel": "IMD318",
  "title": "My first personal website, told through photos, music and milestones.",
  "description": "I brought a profile, photo galleries and favourite songs together on one site during my diploma.",
  "meta": "Individual web project",
  "href": "https://qalski.github.io/IMD318/index.html",
  "source": "https://github.com/Qalski/IMD318",
  "image": "https://cdn.dribbble.com/userupload/43955214/file/original-d4cde1de803e84b97d8892e3444c04b0.png?resize=1024x768&vertical=center",
  "imageClass": "aspect-4/3",
  "imageAlt": "RBP template illustration for IMD318"
},
{
  icon: Layers,
  "id": "acblog",
  "iconLabel": "ACblog",
  "title": "Exploring history through Assassin’s Creed.",
  "description": "I organised game reviews and timelines on Wix so readers can browse by period, from antiquity to the Renaissance.",
  "meta": "Wix website design",
  "href": "https://izhamhaiqal12.wixsite.com/acblog",
  "source": "",
  "image": "https://cdn.dribbble.com/userupload/30310902/file/original-621e7fe47be9d11ee14544456c693bec.png?resize=1024x768&vertical=center",
  "imageClass": "aspect-4/3",
  "imageAlt": "RBP template illustration for ACblog"
}
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="text-foreground/65 max-w-[33ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
              Websites I built on my own and with classmates at UiTM.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <p className="text-foreground/50 text-center text-xs">Preview artwork from the RBP template via Dribbble. Open a card to see the actual project.</p>
        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border-foreground/8 focus-visible:outline-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article className="group/project relative border-foreground/8 bg-background flex translate-y-0 cursor-pointer flex-col gap-4 rounded-3xl border p-3 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[translate,box-shadow,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--foreground)_14%,transparent)] hover:shadow-[0_10px_20px_-8px_rgb(0_0_0/0.12),0_4px_8px_-4px_rgb(0_0_0/0.08)] sm:p-3.5 dark:shadow-[0_1px_2px_rgb(0_0_0/0.4)] dark:hover:shadow-[0_10px_24px_-8px_rgb(0_0_0/0.6),0_4px_8px_-4px_rgb(0_0_0/0.4)]">
        <header className="flex items-center gap-2.5 px-1 pt-2">
          <span className="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
            <Icon className="text-foreground h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-foreground text-sm font-medium tracking-tight">
            {project.iconLabel}
          </span>
        </header>

        <div
          className={`ring-foreground/5 bg-foreground/5 relative w-full overflow-hidden rounded-2xl ring-1 ${project.imageClass}`}
        >
          <div className="absolute inset-0 scale-100 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/project:scale-[1.06]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
              priority={index < 2}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-3xl">{project.title}</a>
          </h3>
          <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <p className="text-foreground/50 px-1 pb-2 text-[12px] tracking-tight">
          {project.meta}
          {project.source && <a href={project.source} target="_blank" rel="noopener noreferrer" className="relative z-10 float-right hover:underline">GitHub ↗</a>}
        </p>
      </article>
    </FadeIn>
  );
}
