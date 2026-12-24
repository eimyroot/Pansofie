import Image from "next/image";
import Link from "next/link";
import { PublicShell } from "../../components/public/PublicShell";
import { PansofieVisualEngine } from "../../components/public/PansofieVisualEngine";
import { PansofieVisualCard } from "../../components/public/PansofieVisualCard";

export const metadata = { title: "Pansofie Labs", description: "Pansofie Labs jako bezpečný prostor pro pokusy, pozorování a praktické projekty." };

const LABS = [
  ["Green Hope", "Příroda, péče a konkrétní místo.", "/green-hope"],
  ["Urban Family Farm", "Pěstování, práce, hodnota a ekonomika.", "/urban-family-farm"],
  ["Digitální kompost", "Materiály, data a druhý život věcí.", "/digitalni-kompost"],
];
const PRINCIPLES = [["Experimenty", "Testujeme malé prototypy před velkými sliby."], ["Pozorování", "Hypotéza se opírá o skutečný kontext a výsledek."], ["Sdílení", "To, co funguje, může pomoci škole, rodině nebo komunitě."], ["Dopad", "Dopad se dokládá jen tam, kde pro něj existují podklady."]];

export default function LabsPage() {
  return <PublicShell active="/labs">
    <section className="pw-visual-hero pw-visual-hero--documentary pw-visual-hero--labs">
      <div className="pw-visual-hero__copy"><p className="pw-eyebrow">PANSOFIE LABS</p><h1>Bezpečný prostor pro pokusy.</h1><p>Labs převádějí otázku do pokusu, pozorování a tvorby. Green Hope, Urban Family Farm, Digitální kompost a další prototypy zůstávají jasně označené podle skutečného stavu.</p><div className="pw-visual-hero__actions"><Link className="pw-button pw-button--dark" href="/projekty">Přehled projektů</Link><Link className="pw-button pw-button--light" href="/kontakt">Navrhnout pokus</Link></div></div>
      <figure className="pw-project-hero-photo"><Image src="/assets/brand-v2/editorial/project-labs.webp" alt="Ilustrační AI vizuál lidí společně ověřujících prototyp ve světlé dílně" fill sizes="(max-width:980px) 100vw, 58vw" priority/><figcaption>Ilustrační AI vizuál · nejedná se o skutečnou akci</figcaption></figure>
    </section>
    <section className="pw-project-flow"><PansofieVisualEngine mode="flow" kicker="PANSOFIE LABS" title="Od otázky k ověření" detail="malý pokus · skutečné pozorování" flow={["Otázka","Prototyp","Pozorování","Sdílení"]}/></section>
    <section className="pw-visual-card-strip pw-visual-card-strip--three">{LABS.map(([title,text,href]) => <PansofieVisualCard title={title} text={text} href={href} label="LAB" key={title}/>)}</section>
    <section className="pw-mini-pill-grid" aria-label="Principy laboratoří">{PRINCIPLES.map(([title,text], index) => <article key={title}><span>{String(index+1).padStart(2,"0")}</span><h3>{title}</h3><p>{text}</p></article>)}</section>
    <section className="pw-next"><div><p className="pw-eyebrow">PROJEKTY</p><h2>Laboratoř dává smysl tehdy, když vede ke konkrétní zkušenosti.</h2><p>Přehled veřejných projektů ukazuje další místa, kde se poznání mění v praxi.</p></div><Link className="pw-button pw-button--dark" href="/projekty">Přehled projektů</Link></section>
  </PublicShell>;
}
