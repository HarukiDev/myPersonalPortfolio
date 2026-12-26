import { SEC, BIG } from "@/lib/ui";
import Accordions from "@/components/Accordions";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import { Marquee } from "@/components/Blocks";
import { content } from "@/lib/content";

const steps = [
  ["Understand", "We talk about your goal, your audience and what the site has to do."],
  ["Design", "I sketch the flow and build a clickable design you can react to."],
  ["Build", "The design becomes a fast, responsive website with motion that fits it."],
  ["Launch", "I test it, deploy it and help with the first round of fixes."],
];
const skills = ["UI/UX design", "Web design", "React", "Next.js", "TypeScript", "GSAP", "Google Cloud", "Back-end APIs", "Java", "Python", "Git and GitHub"];

const CARD = "sticky top-[18svh] mb-[12svh] flex min-h-[56svh] origin-top flex-col justify-between rounded-[28px] border border-(--blue) bg-[#1c140c] p-[6vw]";

const CHIP = "row flex justify-between gap-4 rounded-[99px] border border-[#fff4] px-6 py-3 text-[1.3rem] transition-[color,padding] duration-300 ease-[ease] [&:hover]:text-(--blue)"; // "row" is the GSAP hook

export default async function Page() {
  const projects = (await content.projects()).filter((p) => p.image);
  const awards = await content.groups("awards");
  return (
    <section className="route on">
      <Hero images={projects.map((p) => p.image!)} />
      <div className={SEC}><h2 className={BIG}>A developer who designs what he builds</h2><p className="fill">I’m Jimmy, a cum laude Informatics graduate now doing a master’s in Computer Science at Universitas Sriwijaya. Right now I’m a business support staff in the RAG unit at Bank Negara Indonesia (BNI) through MagangHub. I like taking an idea from a rough sketch all the way to a working website, so the design and the code never drift apart.</p></div>
      <Marquee text="Lintasarta ◉ Bangkit Academy ◎ Bank Negara Indonesia (BNI)" /><Marquee text="UI design ◈ Web ◈ Cloud" reverse />
      <Work items={projects.slice(0, 8)} />
      <div className={SEC}><h2 className={BIG}>What I work with</h2><div className="flex flex-wrap gap-3">{skills.map((s) => <span className={CHIP} key={s}>{s}</span>)}</div></div>
      {/* "stack" has no styles of its own: it is the hook for the GSAP card effect. */}
      <div className="stack px-[6vw] py-[100px] [perspective:1000px]">
        <h2 className="mb-8">How a project goes</h2>
        {steps.map(([t, d]) => <div key={t} className={CARD}><h3 className="text-[clamp(2.4rem,7vw,5rem)] text-(--blue)">{t}</h3><p className="max-w-[40ch] text-[1.3rem]">{d}</p></div>)}
      </div>
      <div className={SEC}><Accordions groups={awards} /></div>
    </section>
  );
}
