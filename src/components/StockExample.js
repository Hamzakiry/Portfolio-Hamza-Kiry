import { useState } from "react";
import { useLanguage } from "../i18n/Language";
import lots from "../images/atelier-stock-sap-cap/lots.png";

export default function StockExample() {
  const [qty, setQty] = useState(12);
  const { language } = useLanguage();
  const fr = language === "fr";
  const batches = [
    ["LOT-001", fr ? "30 juin 2027" : "30 Jun 2027", 10, Math.min(10, qty)],
    ["LOT-002", fr ? "31 août 2027" : "31 Aug 2027", 7, Math.max(0, qty - 10)]
  ];
  return <section className="stock-example" aria-labelledby="stock-title">
    <div>
      <span className="eyebrow">{fr ? "SIMULATION INTERACTIVE" : "INTERACTIVE EXAMPLE"} · FEFO</span>
      <h2 id="stock-title">{fr ? "Quel lot sortir en premier ?" : "Which batch goes first?"}</h2>
      <p>{fr ? "Le magasin dispose de 17 kg d’amandes. Faites varier la quantité à sortir. Le lot qui expire en juin est utilisé avant celui d’août." : "The shop has 17 kg of almonds. Adjust the quantity to issue. The June batch is used before the August batch."}</p>
      <label htmlFor="stock-qty">{fr ? "Quantité à sortir" : "Quantity to issue"} <strong>{qty} kg</strong></label>
      <input id="stock-qty" type="range" min="1" max="17" value={qty} aria-valuetext={qty + " kg"} onChange={e=>setQty(Number(e.target.value))}/>
      <div aria-live="polite">{batches.map(([id,date,capacity,used])=><div key={id} className="stock-row">
        <span>{id} · {date}</span><b>{used} / {capacity} kg</b>
        <div><i style={{width:(100*used/capacity)+"%"}}/></div>
      </div>)}</div>
    </div>
    <figure><a href={lots} target="_blank" rel="noopener noreferrer"><img src={lots} alt={fr ? "Proposition réelle de sortie pour 12 kg dans Atelier Stock" : "Atelier Stock proposal for a 12 kg issue"}/></a>
      <figcaption>{fr ? "Capture de l’application pour 12 kg. SAP CAP vérifie à nouveau les lots à la confirmation. La simulation ci-contre ne modifie aucun stock." : "App screenshot for 12 kg. SAP CAP rechecks the batches on confirmation. This simulation leaves stock unchanged."}</figcaption>
    </figure>
  </section>;
}
