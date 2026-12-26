import { SEC } from "@/lib/ui";
import { Title } from "@/components/Blocks";
import { contact } from "@/data/site";

export const metadata = { title: "Contact" };

export default function Page() {
  return (
    <section className="route on">
      <div className={SEC}><Title>Say hello</Title><p>{contact.email}<br />{contact.phone}</p><a className="btn" href={contact.whatsapp} target="_blank" rel="noopener">WhatsApp</a></div>
    </section>
  );
}
