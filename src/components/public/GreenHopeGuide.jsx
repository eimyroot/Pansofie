import Link from "next/link";
import styles from "./GreenHopeGuide.module.css";

export function GreenHopeGuide() {
  return <section id="proc-rostlina" className={"pw-story-sequence "+styles.guide} aria-labelledby="green-hope-guide-title" style={{scrollMarginTop:"7rem"}}>
    <div className="pw-section__head"><div><p className="pw-eyebrow">POZNEJ · GREEN HOPE</p><h2 id="green-hope-guide-title">Proč rostlina potřebuje světlo, vodu a prostor pro kořeny?</h2></div><p>Začněme otázkou z každodenního života. Nemusíš si pořizovat účet ani nic kupovat.</p></div>
    <div className={"pw-mini-pill-grid "+styles.grid}>
      <article><span>01</span><h3>Světlo: odkud bere rostlina energii</h3><p>Rostlina využívá světlo při fotosyntéze: z vody a oxidu uhličitého vytváří cukry. Množství vhodného světla závisí na druhu. <a href="https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/lighting-for-indoor-plants">Zdroj: UMN Extension, světlo</a>.</p></article>
      <article><span>02</span><h3>Voda: proč více nemusí být lépe</h3><p>Kořeny potřebují také kyslík. Dlouhodobě přemokřený substrát omezuje přístup vzduchu. Místo pevného kalendáře se řiď stavem substrátu a potřebou konkrétního druhu. <a href="https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/watering-houseplants">Zdroj: UMN Extension, zálivka</a>.</p></article>
      <article><span>03</span><h3>Substrát: živiny, voda a vzduch</h3><p>Vhodné pěstební prostředí musí držet dostatek vláhy a zároveň umožnit odtok přebytečné vody. Směs i zálivku přizpůsob rostlině. <a href="https://www.rhs.org.uk/plants/types/houseplants/growing-guide">Zdroj: Royal Horticultural Society, péče o pokojové rostliny</a>.</p></article>
    </div>
    <p>Nejde o univerzální návod na pěstování každého druhu; nejdřív si ověř, o jakou rostlinu jde. Podklady ověřeny 24. 12. 2026.</p>
    <div className={styles.context} id="souvislosti-rostliny" style={{scrollMarginTop:"7rem"}}><p className="pw-eyebrow">PANSOFICKÉ BRÝLE · VŠE SOUVISÍ SE VŠÍM</p><h3>Co se učíme při péči o jednu rostlinu?</h3><p>Jeden květináč může vést k otázce, jak zacházíme se zdroji, časem a péčí o něco živého. Každý si může vybrat, co mu v životě dává smysl.</p>
      <ul><li><Link href="/16-oblasti#nature">Příroda</Link> · pozorování růstu, vody a světla.</li><li><Link href="/16-oblasti#finance">Finance</Link> · využij nejprve to, co už máš; rozliš náklad, potřebu a přání.</li><li><Link href="/16-oblasti#family">Rodina</Link> · můžete si rozdělit péči a navzájem si říct, co jste pozorovali.</li></ul></div>
    <div className={styles.context} id="zkus-doma" style={{scrollMarginTop:"7rem"}}><p className="pw-eyebrow">ZKUS UŽ DNES · BEZ ÚČTU</p><h3>Deset minut pozorování, žádný nákup</h3>
      <ol className={styles.steps}><li>Najdi rostlinu, kterou už máš doma nebo v okolí, kde můžeš bezpečně pozorovat. Nedotýkej se neznámých rostlin.</li><li>Podívej se, odkud přichází světlo. Pokud je to tvoje pokojová rostlina, ověř stav substrátu a odtok vody; nezalévej jen kvůli této aktivitě.</li><li>Zkus vysvětlit, co může ovlivnit její růst. Vrať se později a porovnej pozorování. Jediné pozorování není důkaz příčiny.</li></ol>
      <p>Nemáš-li rostlinu, stačí zatím přečíst vysvětlení nebo si vybrat jinou oblast. Nic se neukládá, nic se nemusí splnit.</p><Link className="pw-button pw-button--light" href="/mise/rostlina">Chci vypěstovat rostlinu – číst postup</Link></div>
    <p><Link href="/16-oblasti#nature">Zpět k přehledu oblastí</Link> · <Link href="/urban-family-farm#maly-model">Jak souvisí pěstování s prací a ekonomikou?</Link></p>
  </section>;
}
