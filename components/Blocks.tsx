import type { ReactNode } from "react";
import type { Project } from "@/types/content";

export const Title = ({ children }: { children: ReactNode }) => <h1>{children}</h1>;

export function Marquee({ text, reverse = false }: { text: string; reverse?: boolean }) {
  return (
    <div className={reverse ? "marquee rev" : "marquee"}>
      <div className="track">{[0, 1].map((n) => <span key={n}>{`${text} ✺ `.repeat(3)}</span>)}</div>
    </div>
  );
}

export function ProjectCard({ name, info, image, url }: Project) {
  return (
    <article className="card">
      <div>{image ? <img src={image} alt={name} loading="lazy" decoding="async" /> : <b>{name[0]}</b>}</div>
      <h3>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{name}</a> : name}</h3>
      <p>{info}</p>
      {url && <span className="demo" aria-hidden>Live demo</span>}
    </article>
  );
}

export const Projects = ({ items }: { items: Project[] }) => (
  <div className="grid">{items.map((p) => <ProjectCard key={p.name} {...p} />)}</div>
);

