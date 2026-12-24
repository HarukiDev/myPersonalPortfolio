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

export default async function Page() {
  const projects = (await content.projects()).filter((p) => p.image);
  const awards = await content.groups("awards");
  return (
    <section className="route on">
      <Hero images={projects.map((p) => p.image!)} />
      <div className="sec"><h2 className="big">A developer who designs what he builds</h2><p className="fill">I’m Jimmy, a cum laude Informatics graduate now doing a master’s in Computer Science at Universitas Sriwijaya. Right now I’m a business support staff in the RAG unit at Bank Negara Indonesia (BNI) through MagangHub. I like taking an idea from a rough sketch all the way to a working website, so the design and the code never drift apart.</p></div>
      <Marquee text="Lintasarta ◉ Bangkit Academy ◎ Bank Negara Indonesia (BNI)" /><Marquee text="UI design ◈ Web ◈ Cloud" reverse />
      <Work items={projects.slice(0, 8)} />
      <div className="sec"><h2 className="big">What I work with</h2><div className="chips flex flex-wrap gap-3">{skills.map((s) => <span className="row" key={s}>{s}</span>)}</div></div>
      <div className="stack"><h2>How a project goes</h2>{steps.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      <div className="sec"><Accordions groups={awards} /></div>
    </section>
  );
}
