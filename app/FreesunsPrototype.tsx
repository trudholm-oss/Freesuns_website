"use client";

import { useMemo, useState } from "react";

const projects = [
  { title: "A solar roof that preserves Vaud's architectural heritage", location: "Bioley-Magnoux · Vaud", image: "/images/freesuns/hero-heritage.jpg", type: "Heritage", copy: "A sensitive energy renovation that respects the original character of a remarkable village residence.", roi: "3.2%", payback: "20 years" },
  { title: "A contemporary home enhanced by a seamless solar roof", location: "Canton of Solothurn", image: "/images/freesuns/hero-chalet.jpg", type: "Residential", copy: "Architecture, performance and craftsmanship brought together in a single continuous roof surface.", roi: "4.7%", payback: "14 years" },
  { title: "Collège des Parcs", location: "Neuchâtel", image: "/images/freesuns/college-des-parcs.jpg", type: "Landmark", copy: "A monumental protected building restored with discreet Swiss solar technology.", roi: "3.6%", payback: "18 years" },
  { title: "A curved roof becomes an energy landmark", location: "Meggen · Lucerne", image: "/images/freesuns/meggen.jpg", type: "Public", copy: "An award-winning school roof shaped by a demanding curve and resolved with small-format solar tiles.", roi: "4.0%", payback: "17 years" },
  { title: "A university building, quietly renewed", location: "Breguet 2 · Neuchâtel", image: "/images/freesuns/breguet.jpg", type: "Heritage", copy: "A discreet new energy layer for an important building at the heart of academic life.", roi: "4.3%", payback: "16 years" },
  { title: "Alpine living, powered by its setting", location: "Les Diablerets · Vaud", image: "/images/freesuns/diablerets.jpg", type: "Residential", copy: "A mountain residence designed to produce its own energy while preserving the familiar chalet silhouette.", roi: "5.0%", payback: "13 years" },
  { title: "Solar craft in a contemporary language", location: "Canton of Solothurn", image: "/images/freesuns/hero-chalet.jpg", type: "Residential", copy: "A precise, calm roof plane that turns everyday sunlight into long-term value.", roi: "4.5%", payback: "15 years" },
];

const products = [
  { name: "Solaris™ Heritage", tone: "Slate", power: "Up to 141 Wp/m²", fit: "Heritage and contemporary architecture", image: "/images/freesuns/heritage-tile.jpg" },
  { name: "Solaris™ Premium Black", tone: "Pure black", power: "Up to 150 Wp/m²", fit: "Modern architecture", image: "/images/freesuns/premium-black.png" },
  { name: "Solaris™ Classic", tone: "Graphite", power: "Up to 168 Wp/m²", fit: "New construction and renovation", image: "/images/freesuns/tile-construction.webp" },
];

export default function FreesunsPrototype() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [project, setProject] = useState<(typeof projects)[number] | null>(null);
  const [projectFilter, setProjectFilter] = useState("All");
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [product, setProduct] = useState(0);
  const [roofSize, setRoofSize] = useState(140);
  const estimate = useMemo(() => Math.round(roofSize * (product === 1 ? 760 : product === 2 ? 690 : 730) / 1000) * 1000, [roofSize, product]);
  const visibleProjects = projects.filter(p => projectFilter === "All" || p.type === projectFilter).slice(0, showMoreProjects ? projects.length : 3);

  const go = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <main>
      <header className="nav">
        <button className="wordmark" onClick={() => go("home")}>FREESUNS</button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <button onClick={() => go("projects")}>Projects</button><button onClick={() => go("collections")}>Collections</button><button onClick={() => go("technology")}>Technology</button><button onClick={() => go("architects")}>For Architects</button>
        </nav>
        <div className="nav-actions"><span>EN</span><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">Menu</button></div>
      </header>

      {menuOpen && <div className="menu-panel"><button onClick={() => go("projects")}>Projects</button><button onClick={() => go("collections")}>Collections</button><button onClick={() => go("technology")}>Technology</button><button onClick={() => go("architects")}>For Architects</button><button onClick={() => go("contact")}>Begin a conversation</button></div>}

      <section id="home" className="hero">
        <img src="/images/freesuns/hero-concept-evening-sun-v2.png" alt="Concept image of a contemporary residence with its full seamless solar-tile roof illuminated by warm evening sunlight" />
        <div className="hero-support"><p>A beautiful roof without architectural compromise—generating clean energy that, over time, pays for itself.</p><div className="button-row"><button className="button light-button" onClick={() => go("projects")}>Experience Freesuns</button><button className="text-link light" onClick={() => go("contact")}>Discuss your project <span>↗</span></button></div></div>
        <div className="hero-caption"><span>Concept visualisation</span><span>Swiss solar architecture</span><span>Scroll to discover ↓</span></div>
      </section>

      <section className="manifesto section-pad">
        <p className="eyebrow">01 · The proposition</p>
        <div><h2>Energy should enhance architecture,<br /><em>not compete with it.</em></h2><p>Freesuns transforms the complete roof surface into an energy-producing asset. Individually designed in Switzerland, every roof preserves the integrity of the building while generating power for decades.</p></div>
      </section>

      <section id="projects" className="projects section-pad">
        <div className="section-head"><div><p className="eyebrow">02 · Roofs with a story</p><h2>Look closer.<br /><em>Every roof is different.</em></h2></div><p>Explore homes, landmarks and heritage buildings where the solar technology almost disappears. Choose a category, then open a project to discover the architectural challenge behind it.</p></div>
        <div className="project-toolbar" aria-label="Filter projects">{["All", "Residential", "Heritage", "Landmark", "Public"].map(category => <button className={projectFilter === category ? "active" : ""} key={category} onClick={() => { setProjectFilter(category); setShowMoreProjects(true); }}>{category}</button>)}</div>
        <div className={`project-grid ${showMoreProjects || projectFilter !== "All" ? "expanded" : ""}`}>{visibleProjects.map((p, i) => <button className={`project-card project-${i + 1}`} key={p.title} onClick={() => setProject(p)}><img src={p.image} alt={p.title} /><span className="project-overlay"><small>{p.type} · {p.location}</small><strong>{p.title}</strong><span className="project-economics"><b>{p.roi}<small>Illustrative annual return</small></b><b>{p.payback}<small>Illustrative full payback</small></b></span><span className="project-tease">See how architecture, energy and craft came together.</span><i>Discover the story ↗</i></span></button>)}</div>
        {projectFilter === "All" && <div className="more-projects"><p>{showMoreProjects ? "Seven ways a roof can become something more." : "There is more to see—from Alpine residences to complex civic roofs."}</p><button className="button bronze-button" onClick={() => setShowMoreProjects(!showMoreProjects)}>{showMoreProjects ? "Show selected projects" : "Explore more projects"}</button></div>}
      </section>

      <section className="belief"><img src="/images/freesuns/meggen.jpg" alt="Freesuns solar roof on the curved Meggen school roof" /><div><p className="eyebrow light">Beautifully integrated</p><h2>It looks like a roof.<br /><em>It performs like a power station.</em></h2></div></section>

      <section id="collections" className="collections section-pad">
        <div className="section-head"><div><p className="eyebrow">03 · The collection</p><h2>A palette for every<br />architectural language.</h2></div><p>Small-format solar tiles in considered colours and finishes, made to cover complex shapes with remarkable visual continuity.</p></div>
        <div className="product-tabs">{products.map((p, i) => <button key={p.name} className={product === i ? "active" : ""} onClick={() => setProduct(i)}><span>0{i + 1}</span>{p.name}</button>)}</div>
        <div className="product-stage"><div className="product-copy"><p>{products[product].tone}</p><h3>{products[product].name}</h3><dl><div><dt>Performance</dt><dd>{products[product].power}</dd></div><div><dt>Designed for</dt><dd>{products[product].fit}</dd></div><div><dt>Origin</dt><dd>Designed in Switzerland</dd></div></dl><button className="text-link">Explore the collection ↗</button></div><div className="product-image"><img src={products[product].image} alt={products[product].name} /></div></div>
      </section>

      <section id="technology" className="technology how-it-works section-pad">
        <div className="tech-copy"><p className="eyebrow light">04 · How it works</p><h2>From sunlight<br />to lasting value.</h2><p>Follow the complete energy journey through one beautifully integrated home—from the roof and inverter to storage, mobility, the grid, monitoring and long-term savings.</p></div>
        <div className="tech-image"><img src="/images/freesuns/how-it-works-architectural-cutaway-v5.png" alt="Nine-step diagram showing how a Freesuns solar roof powers a home, stores energy, charges a car, returns power to the grid, monitors performance and creates savings" /></div>
        <div className="tech-metrics"><div><strong>100%</strong><span>roof coverage</span></div><div><strong>168</strong><span>Wp/m² available</span></div><div><strong>Swiss</strong><span>designed & engineered</span></div></div>
      </section>

      <section id="estimate" className="return section-pad">
        <div><p className="eyebrow">05 · A better investment</p><h2>A roof that<br /><em>pays for itself.</em></h2><p>Unlike a traditional roof that depreciates, a Freesuns roof generates energy and financial value throughout its lifetime. Explore the collection above to see how the return story can accompany each individual product.</p></div>
        <div className="calculator"><div className="calc-top"><span>Concept estimate</span><strong>{roofSize} m²</strong></div><input type="range" min="60" max="300" value={roofSize} onChange={e => setRoofSize(Number(e.target.value))} aria-label="Roof area" /><div className="range-labels"><span>60 m²</span><span>300 m²</span></div><label>Selected tile<select value={product} onChange={e => setProduct(Number(e.target.value))}>{products.map((p, i) => <option key={p.name} value={i}>{p.name}</option>)}</select></label><div className="estimate"><span>Indicative investment</span><strong>CHF {estimate.toLocaleString("en-CH")}</strong><small>Concept only · excludes installation and project-specific engineering</small></div><button className="button bronze-button" onClick={() => go("contact")}>Request a detailed study</button></div>
      </section>

      <section id="architects" className="architects"><div className="architect-copy"><p className="eyebrow light">06 · For architects</p><h2>Designed for the roof<br />your architecture deserves.</h2><p>Drawings, specifications, material samples and project support—from first sketch to commissioning.</p><button className="button light-button">Enter the architect library</button></div><img src="/images/freesuns/breguet.jpg" alt="Breguet 2 heritage building in Neuchâtel" /></section>

      <section id="contact" className="contact section-pad"><div><p className="eyebrow">07 · Begin a conversation</p><h2>Let us shape an<br /><em>enduring roof.</em></h2></div><form onSubmit={e => { e.preventDefault(); alert("Thank you — this prototype form is ready for a real enquiry workflow."); }}><label>Name<input required placeholder="Your name" /></label><label>Email<input required type="email" placeholder="you@example.com" /></label><label>Project type<select><option>Private residence</option><option>Heritage building</option><option>Commercial project</option><option>Architect / specifier</option></select></label><button className="button bronze-button" type="submit">Discuss your project</button></form></section>

      <footer><span className="wordmark">FREESUNS</span><p>Swiss-engineered solar tiles<br />for architecture without compromise.</p><div><a href="mailto:info@freesuns.com">info@freesuns.com</a><span>+41 79 693 66 20</span><span>Colombier, Switzerland</span></div><small>Clickable redesign concept · imagery and product information from Freesuns.com</small></footer>

      {project && <div className="modal" role="dialog" aria-modal="true"><button className="modal-close" onClick={() => setProject(null)}>Close ×</button><div className="modal-image"><img src={project.image} alt={project.title} /></div><div className="modal-copy"><p className="eyebrow">{project.type} · {project.location}</p><h2>{project.title}</h2><p>{project.copy}</p><div className="modal-return"><article><span>Illustrative annual return on investment</span><strong>{project.roi}</strong></article><article><span>Illustrative full capital payback</span><strong>{project.payback}</strong></article><small>Illustrative concept figures.</small></div><div className="modal-facts"><span><small>System</small>Integrated solar tiles</span><span><small>Approach</small>Architecture first</span><span><small>Origin</small>Swiss engineering</span></div><button className="button bronze-button" onClick={() => { setProject(null); go("contact"); }}>Plan a similar project</button></div></div>}
    </main>
  );
}
