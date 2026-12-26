import { SEC } from "@/lib/ui";
import Accordions from "@/components/Accordions";
import { Marquee, Title } from "@/components/Blocks";
import { content } from "@/lib/content";

export const metadata = { title: "Services" };

export default async function Page() {
  const groups = await content.groups("services");
  return (
    <section className="route on">
      <div className={SEC}><Title>What I can do</Title><Accordions groups={groups} /></div>
      <Marquee text="Design Build Deploy" />
    </section>
  );
}
