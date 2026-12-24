import { contact, nav, socials } from "@/data/site";
import TransitionLink from "./TransitionLink";
import FooterName from "./FooterName";

export default function Footer() {
  return (
    <div className="fw"><footer>
      <h2>Got a project?</h2>
      <div className="flex flex-wrap gap-[10vw]">
        <nav className="[display:grid]">{nav.map((n) => <TransitionLink key={n} href={n === "home" ? "/" : `/${n}`}>{n}</TransitionLink>)}</nav>
        <p>{contact.email}<br />{contact.phone}</p>
        <nav className="[display:grid]">{Object.entries(socials).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener">{name}</a>)}</nav>
      </div>
      <a className="btn" href={contact.whatsapp} target="_blank" rel="noopener">Chat on WhatsApp</a>
      <FooterName text="JIMMY MAULANA" />
    </footer></div>
  );
}
