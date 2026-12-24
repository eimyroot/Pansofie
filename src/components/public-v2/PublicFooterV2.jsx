import Link from "next/link";
import { pathMatches } from "../../domain/public-route-state.js";

import { PUBLIC_FOOTER_V2 } from "../../domain/pansofie-public-v2";

export function PublicFooterV2({ currentPath = "" }) {
  return <footer className="ps2-footer">
    <div className="ps2-footer__lead">
      <div>
        <p className="ps2-eyebrow">PANSOFIE</p>
        <h2>Rozumět světu. Žít v něm vědoměji. Tvořit ho společně.</h2>
      </div>
      <div className="ps2-footer__products">
        <Link href="/young" aria-current={pathMatches(currentPath, "/young") ? "page" : undefined}><span>Pro mladé</span><strong>Pansofie Young</strong></Link>
        <Link href="/pansofie-go" aria-current={pathMatches(currentPath, "/pansofie-go") ? "page" : undefined}><span>Od poznání k činu</span><strong>Pansofie GO</strong></Link>
      </div>
    </div>
    <div className="ps2-footer__map" aria-label="Mapa veřejné Pansofie">
      {PUBLIC_FOOTER_V2.map(([title, links]) => <nav aria-label={title} key={title}>
        <strong>{title}</strong>
        {links.map(([href, label]) => <Link href={href} key={href} aria-current={pathMatches(currentPath, href) ? "page" : undefined}>{label}</Link>)}
      </nav>)}
    </div>
    <div className="ps2-footer__bottom">
      <span>© Pansofie</span>
      <span>Poznání · zkušenost · tvorba · komunita · náprava</span>
    </div>
  </footer>;
}
