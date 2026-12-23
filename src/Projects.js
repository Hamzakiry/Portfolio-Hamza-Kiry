import { useState } from "react";
import FilterBar from "./components/FilterBar";
import { Text, useLanguage } from "./i18n/Language";
import { products } from "./profileData/projects";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PortfolioNav from "./components/PortfolioNav";
import PortfolioFooter from "./components/PortfolioFooter";

const categories = {
 "Orkestra AI": ["SAP", "AI", "Web & ERP"],
 "Pulse — Twitter Sentiment Analysis": ["AI", "Big Data"],
 "Retail Big Data Analytics": ["Big Data", "AI"],
 "Atelier Stock — SAP CAP": ["SAP", "Web & ERP"],
 "SAP Incident Management": ["SAP", "Web & ERP"],
 "Intelligent Quotation with Odoo 17 & Local AI": ["AI", "Web & ERP"],
 "Nador Flight Monitor": ["Mobile"],
 "COVID-19 Global Dashboard": ["Big Data"],
 "House Price Prediction using Machine Learning": ["AI"],
 "Face Recognition Kotlin": ["AI", "Mobile"],
 "Sneaks": ["AI", "Mobile"],
 "Al Karama": ["Web & ERP"],
 "Python Invaders Game": ["Other"]
};
export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = products.filter(project => filter === "All" || categories[project.title]?.includes(filter));
  const { t } = useLanguage();
  return <div className="portfolio-site"><PortfolioNav/><main id="main-content" tabIndex={-1} className="projects-page">
    <div className="projects-heading"><span className="eyebrow"><Text value="SELECTED WORK"/> / {products.length} <Text value="PROJECTS"/></span><h1><Text value={"Ideas turned into"}/><br/><span className="accent"><Text value={"real-world projects."}/></span></h1><p><Text value={"Explore my projects, their technical details and source repositories."}/></p></div>
    <FilterBar options={["All", "AI", "Big Data", "SAP", "Web & ERP", "Mobile"]} active={filter} onChange={setFilter}/>
    <p className="filter-result" role="status">{visible.length} / {products.length} <Text value="PROJECTS"/></p>
        <div className="project-grid">
          {visible.map((project) => {
            const Card = project.detailsPath ? Link : "a";
            const destination = project.detailsPath ? { to: project.detailsPath } : { href: project.link, target: "_blank", rel: "noopener noreferrer" };
            return (
            <Card
              key={project.title}
              {...destination}
              className="project-card"
            >
              <div className="project-image">
                <img
                  loading="lazy" decoding="async" src={project.thumbnail}
                  alt={t(project.title === "SAP Incident Management" ? "Customer incident list in SAP Fiori Elements" : project.title)}
                  className="h-60 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="project-body"><span className="project-number">{String(products.indexOf(project) + 1).padStart(2, "0")}<Text value={" / PROJECT"}/></span>
                <h2 className="text-xl font-semibold text-white">
                  <Text value={project.title}/>
                </h2>
                {project.technologies && <ul className="project-tags" aria-label="Technologies">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>}
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  <Text value={project.description}/>
                </p>

                <div className="project-cta"><Text value={project.detailsPath ? "View project details" : " View repository "}/><ArrowUpRight size={17}/>
                </div>
              </div>
            </Card>
          );})}
        </div>
</main><PortfolioFooter/></div>;
}

