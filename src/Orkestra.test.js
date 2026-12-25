import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProjectDetail from "./ProjectDetail";
import { LanguageProvider } from "./i18n/Language";

test.each(["fr","en"])("Orkestra gallery and deployment status in %s", lang => {
  window.scrollTo = jest.fn();
  localStorage.setItem("portfolio-language",lang);
  render(<LanguageProvider><MemoryRouter initialEntries={["/projects/orkestra-ai"]}><Routes>
    <Route path="/projects/:slug" element={<ProjectDetail/>}/>
  </Routes></MemoryRouter></LanguageProvider>);
  const gallery = screen.getByRole("region",{name:lang==="fr"?"Captures d’Orkestra":"Orkestra screenshots"});
  const buttons=gallery.querySelectorAll("button");
  expect(buttons).toHaveLength(6);
  expect(gallery).toHaveTextContent(lang==="fr" ? "3 activités sur 7" : "3 of 7 activities");
  expect(screen.getByText(/46 tests locaux|46 local tests/)).toBeInTheDocument();
  const sources=new Set();
  for (const button of buttons) {
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed","true");
    const img=gallery.querySelector("img");
    expect(img.closest("a").getAttribute("href")).toEqual(img.getAttribute("src"));
    sources.add(img.getAttribute("src"));
  }
  expect(sources.size).toBe(6);
  expect(screen.getByText(lang==="fr"?/Le déploiement attend/:/SAP BTP deployment is pending/)).toBeInTheDocument();
  localStorage.removeItem("portfolio-language");
});
