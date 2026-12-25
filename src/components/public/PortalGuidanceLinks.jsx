import Link from "next/link";
import { publicGuidanceFor } from "../../domain/pansofie-content";
import styles from "./PortalGuidanceLinks.module.css";

export function PortalGuidanceLinks({ kind, id }) {
  const links = publicGuidanceFor(kind, id);
  if (!links.length) return null;
  return <div className={styles.links}>
    <p className={styles.kicker}>MOHLO BY TĚ ZAJÍMAT</p>
    {links.map(({href,question,why}) => <div key={href}>
      <Link href={href}>{question}</Link><p>{why}</p>
    </div>)}
  </div>;
}
