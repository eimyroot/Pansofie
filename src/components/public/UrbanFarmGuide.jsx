import Link from "next/link";
import styles from "./GreenHopeGuide.module.css";

export function UrbanFarmGuide() {
  return <section id="maly-model" className={"pw-story-sequence "+styles.guide} aria-labelledby="urban-farm-guide-title" style={{scrollMarginTop:"7rem"}}>
    <div className="pw-section__head"><div><p className="pw-eyebrow">ŽIVOT V SOUVISLOSTECH · URBAN FAMILY FARM</p><h2 id="urban-farm-guide-title">Co opravdu stojí jedna porce jídla?</h2></div><p>Není to jen cenovka. Za výsledkem jsou příroda, čas, práce, věci a rozhodnutí lidí. Zkus se na ně podívat společně.</p></div>
    <div id="pansoficke-bryle" className={styles.context} style={{scrollMarginTop:"7rem"}}>
      <p className="pw-eyebrow">PANSOFICKÉ BRÝLE · PODÍVEJ SE JINAK</p><h3>Malá porce, velký příběh.</h3>
      <p>V regálu obvykle vidíš hotový výrobek. Zkus se zeptat: co se muselo stát, aby tu byl? Nejde o to cítit vinu za nákup. Jde o to mít víc souvislostí pro vlastní volbu.</p>
      <p>V moderní Pansofii propojujeme Komenského myšlenku porozumění celku s inspirací Baťovým důrazem na práci, odpovědnost a službu. Smyslem není skóre ani výdělek za každou cenu, ale něco užitečného pochopit a vytvořit pro sebe i druhé. <a href="https://komensky.mjakub.cz/pansofie-idc99">Komenského pansofie</a> · <a href="https://www.bata150.cz/tomas-bata">Baťův odkaz</a>.</p>
      <ul><li><Link href="/green-hope#proc-rostlina">Co potřebovala živá rostlina?</Link> Světlo, voda a vhodné podmínky. Nejdřív se podívej na <Link href="/16-oblasti#nature">přírodu</Link>.</li>
        <li><Link href="/16-oblasti#work">Čí čas a práce za výsledkem jsou?</Link> Pěstovat, pečovat, zpracovat a zabalit. Přemýšlej i o práci, kterou peněžní model nezachytí.</li>
        <li><Link href="/16-oblasti#finance">Co znamená cena a náklad?</Link> Část peněz odchází na vstupy; cena není automaticky zisk. Podívej se i na <Link href="/7-cest#prosperity">cestu Prosperita</Link>.</li>
        <li><Link href="/16-oblasti#ethics">Co udělám s výsledkem?</Link> Nemusím nic prodat. Spotřeba, sdílení či opakované využití materiálu mají různé důsledky.</li></ul>
    </div>
    <div className={styles.context} id="porovnej-naklady" style={{scrollMarginTop:"7rem"}}>
      <p className="pw-eyebrow">ILUSTRAČNÍ MODEL · NIKOLIV REÁLNÁ CENOVKA</p><h3>Čtyři porce z jedné malé pěstební misky.</h3>
      <p>Všechny následující částky, výnos i počet porcí jsou vymyšlené pro snadné počítání. Nejsou ověřenou cenou, úrodou, příjmem ani doporučením něco koupit.</p>
      <div className={"pw-mini-pill-grid "+styles.grid}>
        <article><span>01</span><h3>Model přímých peněžních nákladů</h3><p>Semena 20 Kč, substrát 15 Kč, voda a energie 5 Kč, použitá nádoba bez nového výdaje: 0 Kč. Součet 40 Kč.</p></article>
        <article><span>02</span><h3>Kolik připadá na porci?</h3><p>Pokud model předpokládá čtyři stejné využitelné porce, 40 ÷ 4 = 10 Kč přímých nákladů na porci. Když výnos klesne, náklad na porci vzroste.</p></article>
        <article><span>03</span><h3>Tržba není totéž co čistý zisk</h3><p>Čistě hypotetická cena 15 Kč × 4 porce = 60 Kč. Rozdíl oproti 40 Kč je 20 Kč před časem práce, dalšími výdaji, ztrátami či případnými povinnostmi. Není to skutečný zisk.</p></article>
      </div>
      <details><summary>Co když prodám jen tři porce?</summary><p>15 × 3 = 45 Kč modelové tržby, rozdíl 45 − 40 = 5 Kč před ostatními náklady. Čtvrtou porci lze spotřebovat či sdílet – ale to nevytvoří prodejní příjem.</p></details>
      <details><summary>Co když žádnou porci neprodám?</summary><p>Tržba je 0 Kč, přímé peněžní náklady modelu zůstávají 40 Kč. Může vzniknout nepeněžní hodnota pro rodinu či zkušenost – ne peněžní zisk. Nemusíš z každé zkušenosti dělat obchod.</p></details>
      <p>Nejde o návod k prodeji potravin. Před skutečnou výrobou a prodejem by bylo nutné znát konkrétní hygienické a právní podmínky, skutečné vstupy a skutečné náklady. V tomto modelu nic neprodáváme.</p>
    </div>
    <div className={styles.context} id="maly-krok" style={{scrollMarginTop:"7rem"}}>
      <p className="pw-eyebrow">ZKUS V ŽIVOTĚ · 0 KČ · BEZ ÚČTU</p><h3>Jedno malé rozhodnutí, aniž bys musel/a cokoliv koupit.</h3>
      <ol className={styles.steps}><li>Vyber si něco, co už doma máš, nebo jen výše uvedený model. Představ si, kolik vstupů a práce bylo potřeba k jeho vzniku.</li>
        <li>Zkus si na papíře nebo v hlavě rozlišit peněžní výdaj, čas, práci a to, co lze využít znovu. Nic nemusíš nikam zadávat.</li>
        <li>Pokud chceš, podělte se doma o zkušenost: starší člověk může přidat postup z praxe, dospělý promyslet zdroje, mladý nabídnout vlastní nápad nebo spočítat model s vhodnou podporou. Role určují lidé sami, ne jejich věk.</li>
        <li>Zvaž, který výsledek má pro tebe smysl: použít, sdílet, opravit či vytvořit něco dalšího. I pouhé pochopení souvislosti je v pořádku.</li></ol>
      <p><Link className="pw-button pw-button--light" href="/green-hope#zkus-doma">Chci nejdřív zkusit pozorovat rostlinu</Link></p>
      <p><Link href="/16-oblasti#family">Rodina</Link> · <Link href="/family-team">Jak může rodina spolupracovat</Link> · <Link href="/16-oblasti#creation">Tvorba</Link> · <Link href="/digitalni-kompost">Jak dát materiálu další smysl</Link></p>
    </div>
    <p>Urban Family Farm je model praktického cyklu, nikoli nabídka existující farmy či ověřeného výdělku. Zde se žádné osobní výsledky, body, data ani peníze neukládají.</p>
  </section>;
}
