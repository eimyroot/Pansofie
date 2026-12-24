import { PublicHeaderV2 } from "../public-v2/PublicHeaderV2";
import { PublicFooterV2 } from "../public-v2/PublicFooterV2";
import { PublicBackToTop } from "../public-v2/PublicBackToTop";

export function PublicShell({ children, active = "", current = active }) {
  // Retain legacy body typography and existing anchor; only shared public chrome changes.
  return <div className="pw-site" id="ps2-top" tabIndex={-1}>
    <a className="skip-link" href="#obsah">Přejít na obsah</a>
    <PublicHeaderV2 currentPath={current}/>
    <main id="obsah">{children}</main>
    <PublicBackToTop/>
    <PublicFooterV2 currentPath={current}/>
  </div>;
}
