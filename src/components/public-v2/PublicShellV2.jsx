import { PublicFooterV2 } from "./PublicFooterV2";
import { PublicHeaderV2 } from "./PublicHeaderV2";
import { PublicBackToTop } from "./PublicBackToTop";

export function PublicShellV2({ children, currentPath = "/", footer = null }) {
  return <div className="ps2-site" id="ps2-top" tabIndex={-1}>
    <a className="ps2-skip-link" href="#ps2-main">Přejít na hlavní obsah</a>
    <PublicHeaderV2 currentPath={currentPath}/>
    <main id="ps2-main">{children}</main>
    <PublicBackToTop/>
    {footer ?? <PublicFooterV2 currentPath={currentPath}/>}
  </div>;
}
