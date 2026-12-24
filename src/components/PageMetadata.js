import { products } from "../profileData/projects";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/Language";

export default function PageMetadata() {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  useEffect(() => {
    const base = "Hamza Kiry Portfolio";
    const project = products.find(item => item.detailsPath === pathname);
    const prefix = project ? project.title + " | " : pathname === "/projects" ? (language === "fr" ? "Projets | " : "Projects | ") : pathname === "/certifications" ? "Certifications | " : pathname === "/contact" ? "Contact | " : "";
    document.title = pathname === "/" ? base + " | AI, Big Data & SAP BTP" : prefix + base;
    const description = language === "fr" ? "Hamza Kiry, étudiant en dernière année d’ingénierie IA et Big Data à Agadir. Découvrez mes applications SAP BTP et CAP, mes projets Odoo et mes traitements de données avec PySpark." : "Hamza Kiry is a final-year AI and Big Data engineering student in Agadir, Morocco. Explore his SAP BTP and CAP applications, Odoo projects and PySpark pipelines.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", language === "fr" ? "fr_FR" : "en_US");
  }, [language, pathname]);
  return null;
}
