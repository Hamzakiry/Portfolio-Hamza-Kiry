import OrkestraGallery from "./components/OrkestraGallery";
import ProjectDemo from "./components/ProjectDemo";
import StockExample from "./components/StockExample";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Text, useLanguage } from "./i18n/Language";
import PortfolioNav from "./components/PortfolioNav";
import PortfolioFooter from "./components/PortfolioFooter";
import { products } from "./profileData/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t, language } = useLanguage();
  const [demo,setDemo] = useState(null);
  const project = products.find(item => item.details?.slug === slug);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  const details = project?.details;
  return <div className="portfolio-site"><PortfolioNav/><main id="main-content" className="project-detail-page" tabIndex={-1}>
    <Link to="/projects" className="project-back"><ArrowLeft size={16}/><Text value="Back to projects"/></Link>
    {!details ? <header className="project-detail-header"><h1><Text value="Project not found"/></h1><p><Text value="This project is not in the portfolio."/></p></header> : <>
      <header className="project-detail-header">
        <span className="eyebrow"><Text value="PROJECT OVERVIEW"/></span>
        <h1><Text value={project.title}/></h1>
        <p className="project-context"><Text value={details.context}/></p>
        <p><Text value={project.description}/></p>
        {project.technologies?.length > 0 && <ul className="project-tags" aria-label={t("Technologies")}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>}
        {slug === "retail-big-data-analytics" && <>
          <a className="primary-button" href={process.env.PUBLIC_URL + "/retail/index.html?" + language} target="_blank" rel="noopener noreferrer"><Text value="Try the demo"/><ArrowUpRight size={17}/></a>
          <a className="primary-button" href={process.env.PUBLIC_URL + "/retail/Retail_Analytics_Hamza_Kiry.pdf"} target="_blank" rel="noopener noreferrer"><Text value="Report (PDF, FR)"/><ArrowUpRight size={17}/></a>
        </>}
        {slug === "covid-19-dashboard" && <a className="primary-button" href={process.env.PUBLIC_URL + "/covid/index.html?" + language} target="_blank" rel="noopener noreferrer"><Text value="Try the demo"/><ArrowUpRight size={17}/></a>}
        {["sneaks","flight-radar-analytics"].includes(slug) && <button className="primary-button" aria-expanded={demo===slug} aria-controls="project-demo" onClick={()=>setDemo(demo===slug ? null : slug)}><Text value={demo===slug ? "Close demo" : "Try the demo"}/></button>}
        <a href={project.link} className="primary-button" target="_blank" rel="noopener noreferrer"><Text value="View GitHub repository"/><ArrowUpRight size={17}/></a>
      </header>
      {slug === "orkestra-ai" && <OrkestraGallery project={project}/>}
      <div id="project-demo">{demo===slug && <ProjectDemo slug={slug}/>}</div>
      {slug === "atelier-stock-sap-cap" && <StockExample/>}
      <section className="project-detail-section" aria-labelledby="project-goal">
        <span className="eyebrow">01 / <Text value="BUSINESS GOAL"/></span><h2 id="project-goal"><Text value="Project purpose"/></h2>
        <p><Text value={details.goal}/></p>
        <ul className="project-feature-list">{details.features.map(feature => <li key={feature}><Text value={feature}/></li>)}</ul>
      </section>
      <section className="project-detail-section" aria-labelledby="project-architecture">
        <span className="eyebrow">02 / <Text value="ARCHITECTURE"/></span><h2 id="project-architecture"><Text value="How the project is organized"/></h2>
        <ol className="architecture-flow" aria-label={t("Application architecture")}>{details.flow.map(layer => <li key={layer}><Text value={layer}/></li>)}</ol>
      </section>
      <section className="project-detail-section" aria-labelledby="project-learning">
        <span className="eyebrow">03 / <Text value="DELIVERY & LEARNING"/></span><h2 id="project-learning"><Text value="Technical practice and scope"/></h2>
        <p><Text value={details.learning}/></p>{details.contributions && <><h3><Text value="My contribution"/></h3><ul className="project-feature-list">{details.contributions.map(item => <li key={item}><Text value={item}/></li>)}</ul></>}<p className="project-scope-note"><Text value={details.scope}/></p>{details.improvements && <><h3><Text value="Recommended next steps"/></h3><ul className="project-feature-list">{details.improvements.map(item => <li key={item}><Text value={item}/></li>)}</ul></>}
      </section>
      {slug !== "orkestra-ai" && <section className="project-detail-section" aria-labelledby="project-preview">
        <span className="eyebrow">04 / <Text value={!!details.previewKind ? "PROJECT VISUALS" : "PROJECT SCREENSHOTS"}/></span><h2 id="project-preview"><Text value={!!details.previewKind ? "Project visuals" : "Project preview"}/></h2>
        <div className="project-evidence-grid"><figure className={details.previewPortrait ? "evidence-mobile" : "evidence-wide"}>
          <a href={project.thumbnail} target="_blank" rel="noopener noreferrer" aria-label={t("Open full-resolution image")+': '+t(project.title)}><picture>{details.previewMobile && <source media="(max-width: 700px)" srcSet={details.previewMobile}/>}<img src={project.thumbnail} alt={t(details.previewAlt || project.title)} loading="lazy" decoding="async"/></picture></a>
          <figcaption><h3><Text value={project.title}/></h3><p><Text value={details.previewCaption || "Existing portfolio visual. Open the image at full resolution."}/></p><a href={project.thumbnail} target="_blank" rel="noopener noreferrer"><Text value="Open full-resolution image"/><ArrowUpRight size={14}/></a></figcaption>
        </figure>{details.screenshots?.map(shot => <figure key={shot.src} className={shot.portrait ? "evidence-mobile" : undefined}>
          <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={t("Open full-resolution image")+': '+t(shot.title)}><img src={shot.src} alt={t(shot.alt)} loading="lazy" decoding="async"/></a>
          <figcaption><h3><Text value={shot.title}/></h3><p><Text value={shot.caption}/></p><a href={shot.src} target="_blank" rel="noopener noreferrer"><Text value="Open full-resolution image"/><ArrowUpRight size={14}/></a></figcaption>
        </figure>)}</div>
      </section>}
    </>}
  </main><PortfolioFooter/></div>;
}
