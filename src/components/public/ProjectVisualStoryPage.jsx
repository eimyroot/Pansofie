import Link from "next/link";
import Image from "next/image";
import { PublicShell } from "./PublicShell";
import { EditorialFeatureBand } from "./EditorialFeatureBand";
import { PansofieVisualEngine } from "./PansofieVisualEngine";
import { PansofieArtPanel } from "./PansofieArtPanel";
import { PansofieDocumentaryBand } from "./PansofieDocumentary";

export function ProjectVisualStoryPage({ active="/projekty", current, eyebrow, title, lead, image, imageAlt, heroNote, documentaryImage, documentaryTitle, documentaryNote, visualCards=[], principles=[], editorialFeature, sequence=[], topics=[], cta, note, children, heroCta, heroDocumentary = false }) {
  return <PublicShell active={active} current={current}>
    <section className={"pw-visual-hero pw-visual-hero--project-story " + (heroDocumentary && documentaryImage ? "pw-visual-hero--documentary" : "pw-visual-hero--engine")}>
      <div className="pw-visual-hero__copy"><p className="pw-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{lead}</p>
        {(heroCta || cta) && <div className="pw-visual-hero__actions"><Link className="pw-button pw-button--dark" href={(heroCta || cta).href}>{(heroCta || cta).label}</Link><Link className="pw-button pw-button--light" href="/projekty">Přehled projektů</Link></div>}
      </div>
      {heroDocumentary && documentaryImage ? <figure className="pw-project-hero-photo"><Image src={documentaryImage} alt={imageAlt || ""} fill priority sizes="(max-width: 980px) 100vw, 56vw"/><figcaption>Ilustrační obraz · {documentaryTitle || eyebrow}</figcaption></figure> : <div className="pw-visual-hero__engine"><PansofieVisualEngine mode="flow" kicker={eyebrow} title="Od otázky ke zkušenosti" detail={heroNote || "poznání → zkušenost → další krok"} flow={(heroNote || "poznání → zkušenost → další krok").split("→").map(item=>item.trim()).filter(Boolean)}/></div>}
    </section>
    {children}
    {visualCards.length > 0 && <section className={`pw-visual-card-strip pw-visual-card-strip--${visualCards.length === 4 ? "four" : "three"}`}>
      {visualCards.map((card, index) => <Link href={card.href} className="pw-visual-card" key={card.title}><div><PansofieArtPanel compact eyebrow={card.label} title={card.title} detail={card.text} nodes={[card.label, "Místo", "Zkušenost", "Souvislost"]} variant={index % 2 ? "knowledge" : "nature"}/></div><span>{card.label}</span><h2>{card.title}</h2><p>{card.text}</p></Link>)}
    </section>}
    {heroDocumentary && documentaryImage && <section className="pw-project-flow" aria-label="Souvislosti a zkušenost"><div><p className="pw-eyebrow">{eyebrow}</p><h2>{documentaryTitle || title}</h2><p>{documentaryNote}</p></div><PansofieVisualEngine mode="flow" kicker={eyebrow} title="Od otázky ke zkušenosti" detail={heroNote || "poznání → zkušenost → další krok"} flow={(heroNote || "poznání → zkušenost → další krok").split("→").map(item=>item.trim()).filter(Boolean)}/></section>}
    {!heroDocumentary && documentaryImage && <PansofieDocumentaryBand src={documentaryImage} eyebrow={eyebrow} title={documentaryTitle || title} alt={imageAlt} note={documentaryNote}/>}
    {editorialFeature && <EditorialFeatureBand {...editorialFeature}/>}
    {principles.length > 0 && <section className="pw-mini-pill-grid">{principles.map(([label,text], index)=><article key={label}><span>{String(index+1).padStart(2,"0")}</span><h3>{label}</h3><p>{text}</p></article>)}</section>}
    {sequence.length > 0 && <section className="pw-story-sequence"><div className="pw-section__head"><div><p className="pw-eyebrow">JAK TO PROBÍHÁ</p><h2>Od prvního kroku k vlastní zkušenosti.</h2></div><p>Kroky nejsou osobní skóre ani povinný žebříček. Pomáhají držet praktický cyklus čitelný.</p></div><ol>{sequence.map((item,index)=><li key={`${item}-${index}`}><span>{String(index+1).padStart(2,"0")}</span><strong>{item}</strong></li>)}</ol></section>}
    {topics.length > 0 && <section className="pw-story-topics"><div><p className="pw-eyebrow">OBLASTI A TÉMATA</p><h2>Co se v projektu může potkat.</h2></div><div>{topics.map(topic=><span key={topic}>{topic}</span>)}</div></section>}
    {note && <section className="pw-visual-note"><p className="pw-eyebrow">PRAVDIVOST</p><p>{note}</p></section>}
    {cta && <section className="pw-next"><div><p className="pw-eyebrow">DALŠÍ KROK</p><h2>{cta.title}</h2><p>{cta.text}</p></div><Link className="pw-button pw-button--dark" href={cta.href}>{cta.label}</Link></section>}
  </PublicShell>;
}
