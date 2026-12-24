import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/Language";

export default function OrkestraGallery({ project }) {
  const { t } = useLanguage();
  const [index, select] = useState(() => typeof window !== "undefined" && window.matchMedia?.("(max-width: 600px)")?.matches ? 3 : 0);
  const views = project.details.screenshots;
  const view = views[index];
  return <section className="project-detail-section orkGallery" aria-label={t("Orkestra screenshots")}>
    <div className="orkOptions">
      {views.map((item, i) => <button key={item.title} type="button" aria-pressed={index === i}
        onClick={() => select(i)}>{t(item.title)}</button>)}
    </div>
    <figure aria-live="polite">
      <figcaption>{t(view.caption)}</figcaption>
      <a href={view.src} target="_blank" rel="noopener noreferrer">
        <img src={view.src} alt={t(view.alt)} />
        <span>{t("Open full-resolution image")} <ArrowUpRight size={15}/></span>
      </a>
    </figure>
  </section>;
}
