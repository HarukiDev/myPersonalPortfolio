import IdCard from "@/components/IdCard";
import Accordions from "@/components/Accordions";
import { Title } from "@/components/Blocks";
import { content } from "@/lib/content";

export const metadata = { title: "About" };

export default async function Page() {
  const groups = [...(await content.groups("about")), ...(await content.groups("journey"))];
  const certificates = await content.certificates();
  return (
    <section className="route on">
      <div className="about2">
        <div><Title>All about Jimmy</Title><p className="fill">I’m from Palembang. I graduated cum laude with a 3.97 GPA and work across UI/UX, web development and cloud computing. I’m currently a business support staff in the RAG unit at Bank Negara Indonesia (BNI) through MagangHub.</p></div>
        <IdCard />
      </div>
      <div className="sec">
        <div className="now"><div>
          <span className="live">Working here now</span>
          <h2 className="big">Bank Negara Indonesia</h2>
          <h3>Business Support Staff, RAG unit</h3>
          <p>Joined BNI through the MagangHub internship programme.</p>
        </div></div>
        <Accordions groups={groups} pinned={false} />
        <h2 className="big">Certificates</h2>{certificates.map((c) => <div className="row" key={c}><h3>{c}</h3><span>Dicoding, 2024</span></div>)}
      </div>
    </section>
  );
}
