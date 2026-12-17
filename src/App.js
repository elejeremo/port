import React, { useState, useEffect } from 'react';
import profile from './img/profile.jpg';
import LHP from './img/LHP-10.png';
import LS from './img/Comp-1_2.gif';
import Mountain from './img/1K3A3621.jpg';
import Mountain1 from './img/1K3A2741.jpg';
import Mountain2 from './img/1K3A5224-3.jpg';
import Mountain3 from './img/1K3A6525.jpg';
import Mountain4 from './img/1K3A6474.jpg';
import Mountain5 from './img/1K3A6385-2.jpg';
import Mountain6 from './img/1K3A5203-17.jpg';

import './App.css';

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const sidebarStyles = `
  .sidebar { position: fixed; top: 0; left: 0; bottom: 0; width: 220px; z-index: 50;
    padding: 40px 24px; background: #fff; border-right: 1px solid #eee;
    display: flex; flex-direction: column; gap: 48px; font-family: 'Poppins', sans-serif; }
  .sidebar__logo { font-family: 'Playfair Display', Georgia, serif; font-size: 24px;
    font-weight: 500; color: #111; text-decoration: none; }
  .sidebar__links { display: flex; flex-direction: column; gap: 8px; list-style: none; }
  .sidebar__link { display: block; padding: 8px 16px; border-radius: 999px; font-size: 14px;
    font-weight: 500; color: #666; text-decoration: none; transition: all 0.2s ease; }
  .sidebar__link:hover { color: #111; background: #f0efec; }
  .sidebar__link.active { color: #fff; background: #111; }
  .page-content { margin-left: 220px; }

  @media (max-width: 768px) {
    .sidebar { bottom: auto; right: 0; width: auto; padding: 12px 16px; flex-direction: row;
      flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
      border-right: none; border-bottom: 1px solid #eee; }
    .sidebar__logo { font-size: 20px; }
    .sidebar__links { flex-direction: row; gap: 4px; }
    .sidebar__link { padding: 6px 12px; }
    .page-content { margin-left: 0; padding-top: 64px; }
  }
`;

const Sidebar = () => {
  const [active, setActive] = useState('work');

  useEffect(() => {
    const handleScroll = () => {
      let current = 'work';
      LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = id;
        }
      });
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && window.scrollY > 0) current = 'contact';
      setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="sidebar">
      <style>{sidebarStyles}</style>
      <a href="#work" className="sidebar__logo">Jerome Lee</a>
      <ul className="sidebar__links">
        {LINKS.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={`sidebar__link${active === id ? ' active' : ''}`}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

// ─── ProjectCard ──────────────────────────────────────────────────────────────
const ProjectCard = ({ project }) => (
  <a
    href={project.behance || '#'}
    className="project-card"
    style={{ textDecoration: 'none', color: 'inherit' }}
  >
    <div className="project-card__image-wrap">
      {project.main_img_src ? (
        <img src={project.main_img_src} alt={project.title} className="project-card__image" />
      ) : (
        <div className="project-card__placeholder" />
      )}
    </div>
    <div className="project-card__meta">
      <span className="project-card__category">{project.category || 'Design'}</span>
      <h4 className="project-card__title">{project.title}</h4>
      <p className="project-card__subtitle">{project.subtitle}</p>
    </div>
  </a>
);

// ─── PhotographyGrid ─────────────────────────────────────────────────────────
const photoStyles = `
  .masonry { max-width: 1200px; margin: 0 auto; padding: 0 32px; display: grid;
    grid-template-columns: repeat(3, 1fr); grid-auto-rows: 220px; gap: 16px; }
  .masonry__item { border-radius: 12px; overflow: hidden; position: relative;
    cursor: pointer; background: #f0efec; }
  .masonry__item--tall { grid-row: span 2; }
  .masonry__item img { width: 100%; height: 100%; object-fit: cover; display: block;
    transition: transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .masonry__item:hover img { transform: scale(1.04); }
  .masonry__overlay { position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.48) 0%, transparent 50%);
    opacity: 0; transition: opacity 0.3s ease; display: flex; align-items: flex-end;
    padding: 16px; }
  .masonry__item:hover .masonry__overlay { opacity: 1; }
  .masonry__caption { color: #fff; }
  .masonry__caption-title { font-family: 'Poppins', sans-serif; font-size: 14px;
    font-weight: 500; line-height: 1.3; margin: 0 0 2px; }
  .masonry__caption-location { font-family: 'Poppins', sans-serif; font-size: 11px;
    font-weight: 400; opacity: 0.75; margin: 0; }
  .masonry__placeholder { width: 100%; height: 100%;
    background: linear-gradient(135deg, #e8e5e0 0%, #d8d4ce 100%); display: flex;
    align-items: center; justify-content: center; font-family: 'Poppins', sans-serif;
    font-size: 12px; color: #aaa; }

  @media (max-width: 900px) { .masonry { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 560px) {
    .masonry { grid-template-columns: 1fr; }
    .masonry__item--tall { grid-row: span 1; }
  }
`;

const photos = [
  { id: 1, src: Mountain,  title: 'Boat',         location: 'Japan',                  span: 2 },
  { id: 2, src: Mountain1, title: 'Rose',         location: '1.2816° N, 103.8636° E', span: 2 },
  { id: 3, src: Mountain3, title: 'Everfresh',    location: 'Home',                   span: 1 },
  { id: 4, src: Mountain4, title: 'Everfresh',    location: 'Home',                   span: 1 },
  { id: 6, src: Mountain2, title: 'Train',        location: 'Japan',                  span: 2 },
  { id: 7, src: Mountain6, title: 'Train',        location: 'Japan',                  span: 2 },
  { id: 5, src: Mountain5, title: 'Hedysaroides', location: 'Home',                   span: 2 },
];

const PhotographyGrid = () => (
  <>
    <style>{photoStyles}</style>
    <div className="masonry">
      {photos.map((photo) => (
        <div
          key={photo.id}
          className={`masonry__item${photo.span === 2 ? ' masonry__item--tall' : ''}`}
        >
          {photo.src ? (
            <img src={photo.src} alt={photo.title} />
          ) : (
            <div className="masonry__placeholder">{photo.title}</div>
          )}
          <div className="masonry__overlay">
            <div className="masonry__caption">
              <p className="masonry__caption-title">{photo.title}</p>
              <p className="masonry__caption-location">{photo.location}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </>
);

// ─── WorkSection (Projects + Photography unified) ─────────────────────────────
const workStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500&family=Poppins:wght@300;400;500&display=swap');

  .projects-section { padding: 80px 0 100px; background: #fff; }
  .projects-section__header { max-width: 1200px; margin: 0 auto 40px; padding: 0 32px; }
  .projects-section__label { font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
    color: #999; font-family: 'Poppins', sans-serif; font-weight: 500; margin-bottom: 12px; }
  .projects-section__title { font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(2rem, 4vw, 3rem); font-weight: 400; color: #111; line-height: 1.15; margin: 0; }

  .filter-bar { max-width: 1200px; margin: 0 auto 48px; padding: 0 32px; display: flex; gap: 8px; }
  .filter-bubble { padding: 8px 20px; border-radius: 999px; border: 1.5px solid #ddd;
    background: transparent; font-size: 13px; font-family: 'Poppins', sans-serif;
    font-weight: 500; color: #888; cursor: pointer; transition: all 0.2s ease; line-height: 1; }
  .filter-bubble:hover { border-color: #111; color: #111; }
  .filter-bubble.active { background: #111; border-color: #111; color: #fff; }

  .projects-grid { max-width: 1200px; margin: 0 auto; padding: 0 32px; display: grid;
    grid-template-columns: repeat(12, 1fr); gap: 24px; align-items: start; }
  .projects-grid .project-card:nth-child(1) { grid-column: span 7; }
  .projects-grid .project-card:nth-child(2) { grid-column: span 5; margin-top: 80px; }
  .projects-grid .project-card:nth-child(3) { grid-column: span 4; }
  .projects-grid .project-card:nth-child(4) { grid-column: span 8; margin-top: -40px; }

  .project-card { display: block; cursor: pointer; }
  .project-card__image-wrap { width: 100%; border-radius: 12px; overflow: hidden;
    background: #f0efec; aspect-ratio: 4 / 3; position: relative; display: flex;
    align-items: center; justify-content: center; }
  .project-card__image { width: 100%; height: 100%; object-fit: cover; display: block;
    transition: transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .project-card:hover .project-card__image { transform: scale(1.04); }
  .project-card__placeholder { width: 100%; height: 100%;
    background: linear-gradient(135deg, #e8e5e0 0%, #d8d4ce 100%); }
  .project-card__meta { padding: 16px 2px 0; }
  .project-card__category { font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase;
    color: #aaa; font-family: 'Poppins', sans-serif; font-weight: 500; }
  .project-card__title { font-family: 'Poppins', sans-serif; font-size: 15px; font-weight: 500;
    color: #111; line-height: 1.4; margin: 6px 0 0; }
  .project-card__subtitle { font-family: 'Poppins', sans-serif; font-size: 13px; color: #999;
    font-weight: 400; margin: 2px 0 0; }

  @media (max-width: 900px) {
    .projects-grid { grid-template-columns: repeat(2, 1fr); }
    .projects-grid .project-card:nth-child(n) { grid-column: span 1; margin-top: 0; }
  }
  @media (max-width: 560px) {
    .projects-grid { grid-template-columns: 1fr; }
    .projects-grid .project-card:nth-child(n) { grid-column: span 1; }
  }
`;

const WorkSection = ({ projects }) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'Photography'
    ? []
    : activeFilter === 'All'
      ? projects
      : projects.filter(p => p.category === activeFilter);

  return (
    <section id="work" className="projects-section">
      <style>{workStyles}</style>

      <div className="projects-section__header">
        <p className="projects-section__label">Selected Work</p>
        <h2 className="projects-section__title"></h2>
      </div>

      <div className="filter-bar">
        {['All', 'Design', 'Photography'].map(f => (
          <button
            key={f}
            className={`filter-bubble${activeFilter === f ? ' active' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {activeFilter === 'Photography' ? (
        <PhotographyGrid />
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
};

// ─── AboutSection ─────────────────────────────────────────────────────────────
const AboutSection = () => {
  const textStyle = { lineHeight: '1.6', color: '#666', marginBottom: '16px' };

  return (
    <section id="about" style={{ padding: '80px 0', backgroundColor: '#f8f9fa' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div
          className="grid-responsive"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}
        >
          <div>
            <h3 style={{ fontSize: '32px', fontWeight: '300', marginBottom: '24px' }}>About</h3>
            <p style={textStyle}>
              I'm an engineer by training, but the happiest working with visual design and illustrations.
            </p>
            <p style={textStyle}>I take photos sometimes too.</p>
          </div>
          <div style={{ width: '100%', borderRadius: '8px', overflow: 'hidden' }}>
            <img
              src={profile}
              alt="Profile"
              style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover', borderRadius: '8px' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── ContactSection ───────────────────────────────────────────────────────────
const ContactSection = () => {
  const labelStyle = { fontWeight: '600', marginBottom: '8px', color: '#1a1a1a' };
  const linkStyle = { color: '#666', textDecoration: 'none', transition: 'color 0.3s ease' };

  return (
    <section id="contact" style={{ padding: '80px 0', backgroundColor: 'white', textAlign: 'center' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
        <h3 style={{ fontSize: '32px', fontWeight: '300', marginBottom: '48px' }}>Contact</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
          <div>
            <h4 style={labelStyle}>Email</h4>
            <a href="mailto:jerome@example.com" style={linkStyle}>jerome@example.com</a>
          </div>
          <div>
            <h4 style={labelStyle}>Phone</h4>
            <a href="tel:+1234567890" style={linkStyle}>+1 (234) 567-890</a>
          </div>
          <div>
            <h4 style={labelStyle}>Social</h4>
            <a href="#" style={{ ...linkStyle, display: 'block', marginBottom: '4px' }}>Behance</a>
            <a href="#" style={{ ...linkStyle, display: 'block' }}>Instagram</a>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Portfolio (Main App) ─────────────────────────────────────────────────────
const projects = [
  {
    id: 1,
    title: "Lantern Hill Press - Visual Identity",
    subtitle: "(Brief Club)",
    main_img_src: LHP,
    behance: 'https://www.behance.net/gallery/227647001/Lantern-Hill-Press-Visual-Identity-%28Brief-Club%29',
    description: "Complete visual identity design for a publishing house, including logo, typography, and brand guidelines.",
    tags: ["Branding", "Visual Identity", "Print Design"],
    category: "Design"
  },
  {
    id: 2,
    title: "Lionshrooms - Mushroom Jerky",
    subtitle: "Visual Identity",
    main_img_src: LS,
    behance: 'https://www.behance.net/gallery/224758193/Lionshrooms-Mushroom-Jerky-Visual-Identity',
    description: "Organic and earthy brand identity for a sustainable mushroom jerky company.",
    tags: ["Branding", "Packaging", "Sustainability"],
    category: "Design"
  }
];

const globalStyles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    line-height: 1.6;
    color: #333;
  }
  html { scroll-behavior: smooth; }
  ::-webkit-scrollbar { height: 8px; }
  ::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 4px; }
  ::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: #a8a8a8; }
  @media (max-width: 768px) {
    .grid-responsive { grid-template-columns: 1fr !important; }
  }
`;

const Portfolio = () => (
  <>
    <style>{globalStyles}</style>
    <div className="test">
      <Sidebar />
      <main className="page-content">
        <WorkSection projects={projects} />
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  </>
);

export default Portfolio;