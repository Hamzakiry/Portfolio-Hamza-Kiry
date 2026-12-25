import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Database, BrainCircuit, Workflow, ArrowUpRight, ArrowRight } from "lucide-react";
import { useLanguage } from "../i18n/Language";
import { products } from "../profileData/projects";

const stages = [
  {
    icon: Database, label: ["Big Data", "Big Data"],
    subtitle: ["Process & segment", "Traiter et segmenter"],
    title: "Retail Big Data Analytics",
    description: [
      "I reconciled 1,067,371 sales records in PySpark to avoid double counting, then used MLlib to group 5,878 customers by purchasing behaviour.",
      "J’ai rapproché 1 067 371 lignes de ventes avec PySpark pour éviter les doubles comptes, puis regroupé 5 878 clients selon leurs habitudes d’achat avec MLlib."
    ],
    stack: "PySpark / MLlib / Docker"
  },
  {
    icon: BrainCircuit, label: ["Artificial intelligence", "Intelligence artificielle"],
    subtitle: ["Assist with quotations", "Aider à préparer les devis"],
    title: "Intelligent Quotation with Odoo 17 & Local AI",
    description: [
      "During my internship, I integrated a local AI assistant into Odoo 17. It finds similar projects and helps sales staff prepare quotations for review.",
      "En stage, j’ai intégré à Odoo 17 un assistant IA local qui retrouve des projets similaires et aide les commerciaux à préparer les devis. La validation reste entre leurs mains."
    ],
    stack: "Odoo 17 / FastAPI / RAG / Ollama"
  },
  {
    icon: Workflow, label: ["Business applications", "Applications métier"],
    subtitle: ["Plan with SAP CAP", "Planifier avec SAP CAP"],
    title: "Orkestra AI",
    description: [
      "I built a SAP CAP planner that finds free slots around meetings and breaks. A weekly dashboard shows which tasks are complete and what still needs a slot.",
      "J’ai développé avec SAP CAP un agenda qui trouve des créneaux entre les rendez-vous et les pauses. Le bilan hebdomadaire distingue les tâches terminées de celles qui restent à placer."
    ],
    stack: "SAP CAP / Node.js / OData V4 / Python / MCP"
  }
];

export default function ExpertiseJourney() {
  const [active, setActive] = useState(0);
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const fr = language === "fr";
  const copy = pair => pair[fr ? 1 : 0];
  const stage = stages[active];
  const project = products.find(item => item.title === stage.title);
  return <motion.section className="expertise-journey" aria-labelledby="journey-title" initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: .5 }}>
    <div className="journey-heading"><div><span className="eyebrow">{fr ? "MON UNIVERS / IA × DATA × SAP" : "MY FIELD / AI × DATA × SAP"}</span><h2 id="journey-title">{fr ? "Des données aux usages métier." : "From data to business applications."}</h2></div><p>{fr ? "Trois facettes de mon parcours. Explorez les projets qui les illustrent." : "Three sides of my engineering journey. Explore the projects behind them."}</p></div>
    <div className="journey-workspace">
      <div className="journey-path" role="group" aria-label={fr ? "Explorer mes domaines" : "Explore my areas"}>
        {stages.map((item, index) => { const Icon = item.icon; return <button type="button" key={item.title} className={`journey-node ${active === index ? "is-active" : ""}`} aria-pressed={active === index} aria-controls="journey-project" onClick={() => setActive(index)}><span className="journey-node-top"><Icon size={23}/><span>0{index + 1}</span></span><strong>{copy(item.label)}</strong><span>{copy(item.subtitle)}</span><ArrowRight className="journey-node-arrow" size={18}/></button>; })}
      </div>
      <div id="journey-project" className="journey-project" aria-live="polite" aria-atomic="true">
        <motion.div className="journey-project-copy" key={active} initial={reduced ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}><span className="journey-proof">{fr ? "EN PRATIQUE / PROJET RÉALISÉ" : "IN PRACTICE / PROJECT WORK"}</span><h3>{stage.title}</h3><p>{copy(stage.description)}</p><span className="journey-stack">{stage.stack}</span>{project && <Link to={project.detailsPath || "/projects"} className="journey-case-link">{fr ? "Découvrir le projet" : "Explore the project"}<ArrowUpRight size={17}/></Link>}</motion.div>
        {project && <Link to={project.detailsPath || "/projects"} className="journey-preview" aria-label={`${fr ? "Découvrir" : "Explore"} ${stage.title}`}><img src={project.thumbnail} alt={stage.title} width="600" height="400" loading="lazy" decoding="async"/><span>{fr ? "Voir l’étude de projet" : "View project case study"}<ArrowUpRight size={15}/></span></Link>}
      </div>
      <div className="journey-foundation"><span>SAP BTP · SAP Business AI Platform · Joule Studio</span><span>{fr ? "Parcours et attestations dans mon profil ci-dessous" : "Learning journey & achievements in my profile below"}</span></div>
    </div>
  </motion.section>;
}

