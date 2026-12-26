import { contact, nav, socials } from "@/data/site";
import TransitionLink from "./TransitionLink";
import FooterName from "./FooterName";

export default function Footer() {
  return (
    // "fw" is the hook FooterName watches.
    <div className="fw relative h-svh min-h-[560px] [clip-path:inset(0)]"><footer className="fixed right-0 bottom-0 left-0 flex h-svh min-h-[560px] flex-col justify-between gap-4 overflow-hidden bg-(--blue) px-[4vw] pt-[90px] pb-4 text-[14px] text-black">
      <h2 className="m-0 text-[clamp(2.6rem,min(8vw,14svh),8rem)]">Got a project?</h2>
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
