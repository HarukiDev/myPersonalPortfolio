import { SEC } from "@/lib/ui";
import { Projects, Title } from "@/components/Blocks";
import { content } from "@/lib/content";

export const metadata = { title: "Projects" };

export default async function Page() {
  const projects = await content.projects();
  return (
    <section className="route on">
      <div className={SEC}><Title>Every project</Title><Projects items={projects} /></div>
    </section>
  );
}
