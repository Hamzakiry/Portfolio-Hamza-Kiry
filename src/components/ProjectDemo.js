import { useState } from "react";
import { useLanguage } from "../i18n/Language";
import { items, sim } from "../profileData/sneaksCatalog";
import dataset from "./demoFlights.json";

function Sneakers({fr}) {
  const [pick,select]=useState(0);
  const ranking=items.map((_,i)=>i).filter(i=>i!==pick)
    .sort((a,b)=>sim[pick][b]-sim[pick][a]).slice(0,4);
  const colors=["Red","Coral","Grey","White","Navy","Grey","Orange","Green"];
  const name=i=>items[i][0]+" · "+(fr?items[i][1]:colors[i]);
  return <>
    <h2>{fr?"Quelle paire vous plaît ?":"Which pair do you like?"}</h2>
    <p>{fr?"Choisissez un favori pour voir les quatre modèles les plus proches. Cette démo utilise la matrice de similarité cosinus de Sneaks, sans historique de navigation.":"Pick a favourite to see the four closest models. This demo uses the Sneaks cosine similarity matrix without browsing history."}</p>
    <select aria-label={fr?"Paire favorite":"Favourite pair"} value={pick} onChange={e=>select(Number(e.target.value))}>
      {items.map((_,i)=><option key={i} value={i}>{name(i)}</option>)}
    </select>
    <div className="demo-pairs" aria-live="polite">{ranking.map(i=>
      <button key={i} onClick={()=>select(i)}>
        <img alt="" src={process.env.PUBLIC_URL.replace(/\/$/,"")+"/sneaks/nike"+(i+1)+".png"}/>
        <strong>{name(i)}</strong>
        <small>{fr?"Similarité":"Similarity"} · {sim[pick][i].toLocaleString(fr?"fr":"en",{maximumFractionDigits:3})}</small>
      </button>)}</div>
    <p>{fr?"Touchez une suggestion pour en faire votre nouveau favori.":"Select a suggestion to make it your new favourite."}</p>
  </>;
}

function Flights({fr}) {
  const [query,search]=useState("");
  const results=dataset.flights.filter(f=>[f.number,f.airline,f.origin,f.destination].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const label=fr?"Numéro, compagnie ou aéroport":"Flight, airline or airport";
  return <>
    <h2>{fr?"Vols de Nador El Aroui":"Nador El Aroui flights"}</h2>
    <p>{fr?"Cinq vols fictifs du projet. Recherchez ORY ou BCN et ouvrez une fiche.":"Five sample flights from the project. Search ORY or BCN and open a flight."}</p>
    <input type="search" aria-label={label} placeholder={label} value={query} onChange={e=>search(e.target.value)}/>
    {!results.length && <p role="status">{fr?"Aucun vol trouvé.":"No flights found."}</p>}
    {results.map(f=><details key={f.id}><summary>{f.number} · {f.origin} → {f.destination}</summary>
      <p>{f.airline} · {f.aircraft} · {f.altitudeFt} ft · {f.speedKt} kt</p></details>)}
  </>;
}

export default function ProjectDemo({slug}) {
  const fr=useLanguage().language==="fr";
  return <section className="portfolio-demo">{slug==="sneaks"?<Sneakers fr={fr}/>:<Flights fr={fr}/>}</section>;
}
