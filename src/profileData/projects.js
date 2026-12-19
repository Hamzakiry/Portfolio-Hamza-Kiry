import stockImage from "../images/atelier-stock-sap-cap/dashboard.webp";
import { projectDetails } from "./projectDetails";
import sapIncidentImage from "../images/sap-incident-management/incidents-list.webp";
import Pro1 from "../images/Pro1.webp";
import Pro2 from "../images/Pro2.webp";
import flightImage from "../images/nador-flight-monitor/live-desktop.webp";
import sneaksRank from "../images/sneaks/rank.png";
import Pro5 from "../images/Pro5.webp";
import houseImage from "../images/house-price-prediction/interface-1440.webp";
import faceWorkflow from "../images/face-recognition-kotlin/app-home.png";
import karamaImage from "../images/al-karama/home-desktop.webp";
import Pro9 from "../images/Pro9.webp";
import odooDashboard from "../images/odoo-quotation/estimation-dashboard.webp";

const projectData = [
  {
    title: "Intelligent Quotation with Odoo 17 & Local AI",
    link: "https://github.com/Hamzakiry/S1_Docker_Setup_et_Audit_Donnees",
    thumbnail: odooDashboard,
    technologies: ["Odoo 17", "Python", "FastAPI", "RAG", "Docker"],
    description:
      "Two-month assistant engineer internship project: connect Odoo 17 to a local AI service to structure customer requirements, retrieve similar projects and prepare quotations with human validation.",
  },
  {
    title: "Python Invaders Game",
    link: "https://github.com/Hamzakiry/Python-Invaders-Game-main",
    thumbnail: Pro1,
    technologies: ["Python"],
    description: "A Python game project showcasing gameplay logic and interface design.",
  },
  {
    title: "Ecommerce",
    link: "https://github.com/Hamzakiry/ecommerce",
    thumbnail: Pro2,
    description: "An e-commerce application focused on online shopping features.",
  },
  {
    title: "Nador Flight Monitor",
    link: "https://github.com/Hamzakiry/Flight-Radar-Analytics-Dashboard",
    thumbnail: flightImage,
    technologies: ["Flutter", "Dart", "OpenSky API", "OpenStreetMap"],
    description: "Simple flight-monitoring app with a map, search and flight details using live OpenSky observations. Current Flutter/Dart rebuild of a project linked to a one-month internship in Nador in August 2024.",
  },
  {
    title: "Sneaks",
    link: "https://github.com/Hamzakiry/sneaks",
    thumbnail: sneaksRank,
    description: "Sneaks ranks shoes on Android using cosine similarity, favourites and recent views. Recommendations work offline.",
  },
  {
    title: "Face Recognition Kotlin",
    link: "https://github.com/Hamzakiry/FaceRecognition-kotlin",
    thumbnail: faceWorkflow,
    technologies: ["Kotlin", "Android", "FaceSDK", "SQLite"],
    description: "Android face-comparison app with encrypted local profiles, three-observation confirmation and tested storage migration. Academic project from 2025, improved in December 2026.",
  },
  {
    title: "Al Karama",
    link: "https://github.com/Hamzakiry/al-karama",
    thumbnail: karamaImage,
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "SQLite"],
    description: "School presentation website with classes, activities, a photo gallery and pre-enrolment without an account. Two-month internship project, improved in December 2026.",
  },
  {
    title: "Hosmony RSE Atlas",
    link: "https://github.com/Hamzakiry/Hosmony-RSE-Atlas",
    thumbnail: Pro9,
    description: "A project focused on Atlas and RSE-related implementation.",
  },
  {
  title: "COVID-19 Global Dashboard",
  thumbnail: Pro5,
  technologies: ["Streamlit", "Plotly"],
  description:
    "An interactive dashboard built with Streamlit and Plotly to explore global COVID-19 trends through data cleaning, preprocessing, and dynamic visualizations.",
  link: "https://github.com/Hamzakiry/covid-main",
},
{
  title: "House Price Prediction using Machine Learning",
  thumbnail: houseImage,
  technologies: ["Python", "Pandas", "scikit-learn", "Streamlit"],
  description:
    "Academic housing-price regression project with a reproducible training pipeline, model comparison and a Streamlit interface. Original 2025 notebook preserved; improvements added in December 2026.",
  link: "https://github.com/Hamzakiry/-House-Price-Prediction-using-Machine-Learning",
}
];

// Keep complete project records together when changing the gallery order.
export const products = [...projectData];
const ecommerceIndex = products.findIndex(project => project.title === "Ecommerce");
const houseIndex = products.findIndex(project => project.title === "House Price Prediction using Machine Learning");
[products[ecommerceIndex], products[houseIndex]] = [products[houseIndex], products[ecommerceIndex]];

products.unshift({
  title: "SAP Incident Management",
  link: "https://github.com/Hamzakiry/incident-management",
  detailsPath: "/projects/sap-incident-management",
  thumbnail: sapIncidentImage,
  technologies: ["SAP CAP", "Node.js", "CDS", "OData V4", "Fiori Elements", "SAP HANA Cloud", "SAP BTP", "XSUAA"],
  description: "Customer incident management with SAP CAP and Fiori Elements, HANA Cloud persistence and an MTA deployment on SAP BTP Cloud Foundry. Guided SAP CLD200 practice in a Trial environment, November 2026.",
});

products.unshift({
  title: "Atelier Stock — SAP CAP",
  link: "https://github.com/Hamzakiry/atelier-stock-sap-cap",
  thumbnail: stockImage,
  technologies: ["SAP CAP", "Node.js", "CDS", "OData V4", "SQLite", "PostgreSQL", "PWA"],
  description: "Bilingual French/Arabic stock management for a pastry-supplies shop: batches, FEFO stock issues, stocktaking, roles, audit trails and backups. Built with SAP CAP and an installable web interface."
});

// Every gallery and homepage card opens its case study before the source repository.
products.forEach(project => {
  const details = projectDetails[project.title];
  if (!details) return;
  project.detailsPath = `/projects/${details.slug}`;
  project.details = details;
  if (details.technologies) project.technologies = details.technologies;
});
