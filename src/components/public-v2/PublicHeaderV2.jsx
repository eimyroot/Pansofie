"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { PUBLIC_NAV_V2 } from "../../domain/pansofie-public-v2";
import { pathMatches } from "../../domain/public-route-state.js";
import { BrandLockupV2 } from "./BrandLockupV2";
import { UiIconV2 } from "./UiIconV2";

function routeIsActive(currentPath, group) {
  return pathMatches(currentPath, group.href) || group.items.some(({href}) => pathMatches(currentPath, href));
}
export function PublicHeaderV2({ currentPath = "/" }) {
  const ref = useRef(null);
  useEffect(() => {
    const header = ref.current;
    const closeOutside = event => {
      if (!header.contains(event.target)) header.querySelectorAll("details[open]").forEach(node => {node.open = false;});
    };
    document.addEventListener("pointerdown",closeOutside);
    return () => document.removeEventListener("pointerdown",closeOutside);
  }, []);
  const closeOnLink = event => {
    if (!event.target.closest("a")) return;
    ref.current.querySelectorAll("details[open]").forEach(node => {node.open = false;});
  };
  const dismiss = event => {
    if (event.key !== "Escape") return;
    const open = event.target.closest("details[open]");
    if (open) {event.preventDefault();open.open=false;open.querySelector("summary").focus();}
  };
  const current = href => pathMatches(currentPath, href) ? "page" : undefined;
  return <header className="ps2-header" ref={ref} onClick={closeOnLink} onKeyDown={dismiss}>
    <div className="ps2-header__inner">
      <BrandLockupV2 currentPath={currentPath}/>
      <nav className="ps2-nav" aria-label="Hlavní navigace">
        {PUBLIC_NAV_V2.map(group => <details className={"ps2-nav__group" + (routeIsActive(currentPath,group) ? " is-active" : "")} key={group.label} name="pansofie-public-menu">
          <summary className="ps2-nav__top">{group.label}<span aria-hidden="true">⌄</span></summary>
          <div className="ps2-nav__panel">
            {group.items.map(({href,label}) => <Link key={href} href={href} aria-current={current(href)}>{label}</Link>)}
          </div>
        </details>)}
      </nav>
      <nav className="ps2-header__actions" aria-label="Produkty a účet">
        <Link className="ps2-go-link" href="/pansofie-go" aria-current={current("/pansofie-go")}><UiIconV2 id="go"/><span>Pansofie GO<small>Geolokační hra</small></span></Link>
        <Link className="ps2-login-link" href="/login"><UiIconV2 id="account" size={17}/><span>Přihlásit se</span></Link>
      </nav>
      <details className="ps2-mobile-menu">
        <summary><span>Menu</span><span className="ps2-mobile-menu__open"><UiIconV2 id="menu" size={22}/></span><span className="ps2-mobile-menu__close"><UiIconV2 id="close" size={22}/></span></summary>
        <nav aria-label="Mobilní navigace">
          <Link className="ps2-mobile-menu__product" href="/" aria-current={current("/")}>Domů</Link>
          {PUBLIC_NAV_V2.map(group => <details className={"ps2-mobile-menu__group" + (routeIsActive(currentPath,group) ? " is-active" : "")} key={group.label} name="pansofie-public-mobile-group">
            <summary>{group.label}<span aria-hidden="true">⌄</span></summary>
            <div className="ps2-mobile-menu__links">{group.items.map(({href,label}) => <Link key={href} href={href} aria-current={current(href)}>{label}</Link>)}</div>
          </details>)}
          <Link className="ps2-mobile-menu__product" href="/pansofie-go" aria-current={current("/pansofie-go")}>Pansofie GO · Geolokační hra</Link>
          <Link className="ps2-mobile-menu__product" href="/login">Přihlásit se</Link>
        </nav>
      </details>
    </div>
  </header>;
}
