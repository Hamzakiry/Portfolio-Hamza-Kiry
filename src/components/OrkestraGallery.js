import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/Language";

export default function OrkestraGallery({ project }) {
  const { t } = useLanguage();
  const [index, select] = useState(0);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const query = window.matchMedia?.("(max-width: 600px)");
    if (!query) return;
    const sync = () => setCompact(query.matches);
    sync();
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
  }, []);
  const views = project.details.screenshots;
  const view = views[index];
  const image = compact && view.mobile ? view.mobile : view.src;
  return <section className="project-detail-section orkGallery" aria-label={t("Orkestra screenshots")}>
    <div className="orkOptions">
      {views.map((item, i) => <button key={item.title} type="button" aria-pressed={index === i}
        onClick={() => select(i)}>{t(item.title)}</button>)}
    </div>
    <figure aria-live="polite">
      <figcaption>{t(view.caption)}</figcaption>
      <a href={image} target="_blank" rel="noopener noreferrer">
        <img src={image} alt={t(view.alt)} />
        <span>{t("Open full-resolution image")} <ArrowUpRight size={15}/></span>
      </a>
    </figure>
  </section>;
}
