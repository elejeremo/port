import React, { useState, useEffect, useRef } from 'react';
import profile from './img/profile.jpg';
import Mountain from './img/1K3A3621.webp';
import Mountain1 from './img/1K3A8814-5-2.webp';
import Mountain2 from './img/1K3A5330.webp';
import Mountain3 from './img/1K3A8784.jpg';
import Aquascape1 from './img/1K3A4756.webp';
import CK from './img/1K3A7689.jpg';
import CK1 from './img/1K3A7644.jpg';
import AS from './img/1K3A7732.jpg';

import './App.css';

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const CATEGORIES = ['Botanical Practice', 'Photography'];

// Add more names here to get more subheaders under Photography
const SUBSECTIONS = ['General', 'IAPLC'];

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const sidebarStyles = `
  .sidebar { position: fixed; top: 0; left: 0; bottom: 0; width: 260px; z-index: 50;
    padding: 56px 32px; background: #fff; border-right: 1px solid #eee;
    display: flex; flex-direction: column; gap: 64px; font-family: var(--font-sans); }
  .sidebar__logo { font-family: var(--font-sans); font-size: 20px; font-weight: 600;
    letter-spacing: -0.01em; color: #111; text-decoration: none; text-align: left;
    background: none; border: none; cursor: pointer; padding: 0 16px; }
  .sidebar__links { display: flex; flex-direction: column; gap: 12px; list-style: none; }
  .sidebar__link { display: block; padding: 10px 16px; border-radius: 999px; font-size: 14px;
    font-weight: 500; color: #666; text-decoration: none; transition: all 0.2s ease;
    width: 100%; text-align: left; background: none; border: none; cursor: pointer;
    font-family: inherit; }
  .sidebar__link:hover { color: #111; background: #f0efec; }
  .sidebar__link.active { color: #fff; background: #111; }
  .sidebar__sublinks { list-style: none; margin-top: 8px; padding-left: 16px; display: flex;
    flex-direction: column; gap: 4px; }
  .sidebar__sublink { background: none; border: none; cursor: pointer; font-family: inherit;
    font-size: 13px; color: #888; padding: 6px 16px; }
  .sidebar__sublink:hover, .sidebar__sublink.active { color: #111; }
  .sidebar__sublink.active { font-weight: 500; text-decoration: underline; text-underline-offset: 4px; }
  .page-content { margin-left: 260px; }

  @media (max-width: 768px) {
    .sidebar { bottom: auto; right: 0; width: auto; padding: 16px 24px; flex-direction: row;
      flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
      border-right: none; border-bottom: 1px solid #eee; }
    .sidebar__logo { font-size: 18px; padding: 0; }
    .sidebar__links { flex-direction: row; flex-wrap: wrap; gap: 4px; }
    .sidebar__link { padding: 8px 14px; width: auto; }
    .page-content { margin-left: 0; padding-top: 160px; }
  }
`;

const Sidebar = ({ category, onSelect, album, onSelectAlbum, inArticle, onLeaveArticle }) => {
  const [active, setActive] = useState('gallery');

  useEffect(() => {
    const handleScroll = () => {
      // While reading an article, the page sections don't exist
      if (inArticle) {
        setActive('gallery');
        return;
      }
      let current = 'gallery';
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
  }, [inArticle]);

  const selectCategory = (name) => {
    onLeaveArticle();
    onSelect(name);
    onSelectAlbum(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectAlbum = (name) => {
    onSelectAlbum(name);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // About / Contact: leave the article first if needed, then scroll to the section
  const goTo = (e, id) => {
    e.preventDefault();
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    if (inArticle) {
      onLeaveArticle();
      setTimeout(scroll, 60);
    } else {
      scroll();
    }
  };

  return (
    <nav className="sidebar">
      <style>{sidebarStyles}</style>
      <button className="sidebar__logo" onClick={() => selectCategory('Botanical Practice')}>
        Jerome Lee
      </button>
      <ul className="sidebar__links">
        {CATEGORIES.map((name) => (
          <li key={name}>
            <button
              className={`sidebar__link${active === 'gallery' && category === name ? ' active' : ''}`}
              onClick={() => selectCategory(name)}
            >
              {name}
            </button>
            {name === 'Photography' && category === 'Photography' && (
              <ul className="sidebar__sublinks">
                {SUBSECTIONS.map((sub) => (
                  <li key={sub}>
                    <button
                      className={`sidebar__sublink${album === sub ? ' active' : ''}`}
                      onClick={() => selectAlbum(sub)}
                    >
                      {sub}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
        {LINKS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => goTo(e, id)}
              className={`sidebar__link${active === id ? ' active' : ''}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

// ─── Botanical content ────────────────────────────────────────────────────────
// Each item is a card on the grid AND a full article page.
//
// Article body blocks (use any mix, in any order):
//   { type: 'p',     text: '...' }                         paragraph
//   { type: 'h2',    text: '...' }                         section heading
//   { type: 'quote', text: '...' }                         pull quote
//   { type: 'image', src: ImportedImage, caption: '...' }  inline photo
//
// To add a new article: copy one item, give it a unique id, and fill it in.
const botanicalItems = [
  {
    id: 'CK',
    title: 'Commiphora Kataf Seedlings',
    subtitle: 'My lovely batch of 10',
    summary: 'My lovely batch of 10',
    date: 'December 2026',
    image: CK,
    body: [
      {
        type: 'p',
        text: 'I started this cute batch of 10 seeds in DATE',
      },
      { type: 'h2', text: 'Placeholder heading' },
      {
        type: 'p',
        text: 'Use a few short paragraphs for each section. Short paragraphs read well on screens, and the narrow column keeps lines easy to follow.',
      },
      {
        type: 'image',
        src: CK1,
        caption: 'Placeholder caption. Describe what the reader is looking at.',
      },
      {
        type: 'quote',
        text: 'Use a pull quote for the one sentence you want people to remember.',
      },
      { type: 'h2', text: 'Another heading' },
      {
        type: 'p',
        text: 'Close with what you learned, or what you would do differently next time.',
      },
    ],
  },
  {
    id: 'Adenia Stylosa Root System',
    title: 'Moss Studies',
    subtitle: 'Placeholder subtitle for your moss studies.',
    summary: 'Placeholder summary shown on the card. Replace it with a sentence or two.',
    date: 'December 2026',
    image: AS, // set to an imported photo to show a hero image
    body: [
      {
        type: 'p',
        text: 'Placeholder text. Write about your moss studies here.',
      },
    ],
  },
];

const readingTime = (body) => {
  const words = body
    .filter((b) => b.text)
    .map((b) => b.text)
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

// ─── BotanicalGrid ───────────────────────────────────────────────────────────
const BotanicalGrid = ({ items, onOpen }) => (
  <div className="botanical-grid">
    {items.map((item) => (
      <article key={item.id}>
        <button type="button" className="project-card" onClick={() => onOpen(item.id)}>
          <div className="project-card__image-wrap">
            {item.image ? (
              <img src={item.image} alt={item.title} className="project-card__image" />
            ) : (
              <div className="project-card__placeholder" />
            )}
          </div>
          <h4 className="project-card__title">{item.title}</h4>
          <p className="project-card__text">{item.summary}</p>
        </button>
      </article>
    ))}
  </div>
);

// ─── ArticlePage (Medium-style) ──────────────────────────────────────────────
const articleStyles = `
  .article-wrap { background: #fff; padding: 80px 0 140px; }
  .article { max-width: 720px; margin: 0 auto; padding: 0 32px; }

  .article__back { background: none; border: none; cursor: pointer; font-family: var(--font-sans);
    font-size: 14px; font-weight: 500; color: #666; padding: 8px 0; margin-bottom: 48px;
    transition: color 0.2s ease; }
  .article__back:hover { color: #111; }

  .article__title { font-family: var(--font-sans); font-size: clamp(34px, 5vw, 48px);
    font-weight: 600; line-height: 1.15; letter-spacing: -0.025em; color: #111; }
  .article__subtitle { font-family: var(--font-serif); font-size: 22px; line-height: 1.5;
    color: #6b6b6b; margin-top: 24px; }

  .article__meta { display: flex; align-items: center; gap: 16px; margin: 48px 0;
    padding: 24px 0; border-top: 1px solid #eee; border-bottom: 1px solid #eee;
    font-family: var(--font-sans); }
  .article__avatar { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
  .article__author { font-size: 15px; font-weight: 500; color: #111; }
  .article__details { font-size: 13px; color: #757575; margin-top: 2px; }

  .article__hero { margin: 0 -80px 64px; }
  .article__hero img { width: 100%; height: auto; display: block; border-radius: 8px; }

  .article__body p { font-family: var(--font-serif); font-size: 20px; line-height: 1.8;
    color: #242424; margin: 0 0 32px; }
  .article__body h2 { font-family: var(--font-sans); font-size: 28px; font-weight: 600;
    line-height: 1.3; letter-spacing: -0.015em; color: #111; margin: 64px 0 24px; }
  .article__body blockquote { font-family: var(--font-serif); font-style: italic;
    font-size: 26px; line-height: 1.5; color: #111; margin: 56px 0;
    padding-left: 28px; border-left: 3px solid #111; }
  .article__figure { margin: 56px -40px; }
  .article__figure img { width: 100%; height: auto; display: block; border-radius: 8px; }
  .article__figure figcaption { font-family: var(--font-sans); font-size: 14px;
    color: #757575; text-align: center; margin-top: 16px; line-height: 1.5; }

  .article-more { max-width: 1200px; margin: 120px auto 0; padding: 0 64px; }
  .article-more__heading { font-family: var(--font-sans); font-size: 20px; font-weight: 600;
    letter-spacing: -0.01em; color: #111; margin-bottom: 40px; padding-top: 48px;
    border-top: 1px solid #eee; }
  .article-more .botanical-grid { padding: 0; }

  @media (max-width: 900px) {
    .article__hero { margin-left: 0; margin-right: 0; }
    .article__figure { margin-left: 0; margin-right: 0; }
    .article-more { padding: 0 32px; }
  }
  @media (max-width: 560px) {
    .article-wrap { padding-top: 48px; }
    .article { padding: 0 24px; }
    .article__subtitle { font-size: 19px; }
    .article__body p { font-size: 18px; }
    .article__body blockquote { font-size: 22px; }
  }
`;

const renderBlock = (block, i) => {
  switch (block.type) {
    case 'h2':
      return <h2 key={i}>{block.text}</h2>;
    case 'quote':
      return <blockquote key={i}>{block.text}</blockquote>;
    case 'image':
      return (
        <figure key={i} className="article__figure">
          <img src={block.src} alt={block.caption || ''} />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    default:
      return <p key={i}>{block.text}</p>;
  }
};

const ArticlePage = ({ item, others, onBack, onOpen }) => (
  <section className="article-wrap">
    <style>{articleStyles}</style>
    <article className="article">
      <button type="button" className="article__back" onClick={onBack}>
        Back to Botanical Practice
      </button>

      <h1 className="article__title">{item.title}</h1>
      {item.subtitle && <p className="article__subtitle">{item.subtitle}</p>}

      <div className="article__meta">
        <img src={profile} alt="Jerome Lee" className="article__avatar" />
        <div>
          <div className="article__author">Jerome Lee</div>
          <div className="article__details">
            {item.date} · {readingTime(item.body)} min read
          </div>
        </div>
      </div>

      {item.image && (
        <figure className="article__hero">
          <img src={item.image} alt={item.title} />
        </figure>
      )}

      <div className="article__body">{item.body.map(renderBlock)}</div>
    </article>

    {others.length > 0 && (
      <div className="article-more">
        <h3 className="article-more__heading">More from Botanical Practice</h3>
        <BotanicalGrid items={others} onOpen={onOpen} />
      </div>
    )}
  </section>
);

// ─── PhotographyGrid ─────────────────────────────────────────────────────────
// Landscape photos span 2 columns at their natural height; portraits take 1.
// Each tile measures its image and spans the matching number of small grid rows,
// so the layout stays tight (masonry-style) with no cropping.
const ROW_UNIT = 8;   // must match grid-auto-rows below
const GRID_GAP = 24;  // vertical space between photos

const photoStyles = `
  .masonry { max-width: 1200px; margin: 0 auto; padding: 0 64px;
    display: grid; grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: ${ROW_UNIT}px; column-gap: ${GRID_GAP}px; row-gap: 0;
    grid-auto-flow: dense; }
  .masonry__item { align-self: start; border-radius: 5px; overflow: hidden;
    position: relative; cursor: pointer; background: #f0efec; }
  .masonry__item--wide { grid-column: span 2; }
  .masonry__item img { width: 100%; height: auto; display: block;
    transition: transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .masonry__item:hover img { transform: scale(1.04); }
  .masonry__overlay { position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.48) 0%, transparent 50%);
    opacity: 0; transition: opacity 0.3s ease; display: flex; align-items: flex-end;
    padding: 24px; }
  .masonry__item:hover .masonry__overlay { opacity: 1; }
  .masonry__caption { color: #fff; }
  .masonry__caption-title { font-family: var(--font-sans); font-size: 14px;
    font-weight: 500; line-height: 1.3; margin: 0 0 2px; }
  .masonry__caption-location { font-family: var(--font-sans); font-size: 11px;
    font-weight: 400; opacity: 0.75; margin: 0; }

  @media (max-width: 900px) {
    .masonry { grid-template-columns: repeat(2, 1fr); padding: 0 32px; }
  }
  @media (max-width: 560px) {
    .masonry { grid-template-columns: 1fr; padding: 0 24px; }
    .masonry__item--wide { grid-column: span 1; }
  }
`;

// Landscape photos are detected automatically.
// Optional: add span: 2 (force wide) or span: 1 (force narrow) to override.
// To put a photo under a subheader, add album: 'IAPLC' to it.
const photos = [
  { id: 1, src: Mountain, title: 'Boat', album: 'General' },
  { id: 4, src: Mountain1, title: 'Yamanaka', album: 'General' },
  { id: 2, src: Mountain2, title: 'Deer', album: 'General' },
  { id: 3, src: Mountain3, title: 'Sengen', album: 'General' },
  { id: 8, src: Aquascape1, title: 'My layout', album: 'IAPLC' },
];

const PhotoTile = ({ photo }) => {
  const imgRef = useRef(null);
  const [wide, setWide] = useState(photo.span === 2);
  const [rows, setRows] = useState(1);

  // Whenever the image's rendered height changes, recompute how many grid rows it needs
  useEffect(() => {
    const img = imgRef.current;
    if (!img || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      const h = img.getBoundingClientRect().height;
      if (h) setRows(Math.ceil((h + GRID_GAP) / ROW_UNIT));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(img);
    measure();
    return () => ro.disconnect();
  }, []);

  const handleLoad = (e) => {
    if (photo.span) return; // manual override wins
    const { naturalWidth: w, naturalHeight: h } = e.target;
    setWide(w / h > 1.1); // landscape → span 2 columns
  };

  return (
    <div
      className={`masonry__item${wide ? ' masonry__item--wide' : ''}`}
      style={{ gridRowEnd: `span ${rows}` }}
    >
      <img ref={imgRef} src={photo.src} alt={photo.title} onLoad={handleLoad} />
      <div className="masonry__overlay">
        <div className="masonry__caption">
          <p className="masonry__caption-title">{photo.title}</p>
          {photo.location && <p className="masonry__caption-location">{photo.location}</p>}
        </div>
      </div>
    </div>
  );
};

const PhotographyGrid = ({ album }) => {
  // No subheader selected means show every photo
  const shown = album ? photos.filter((p) => p.album === album) : photos;

  return (
    <>
      <style>{photoStyles}</style>
      {shown.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999' }}>{album} photos coming soon.</p>
      )}
      <div className="masonry">
        {shown.map((photo) => (
          <PhotoTile key={photo.id} photo={photo} />
        ))}
      </div>
    </>
  );
};

// ─── GallerySection (Botanical Practice or Photography) ──────────────────────
const galleryStyles = `
  .projects-section { padding: 120px 0 140px; background: #fff; }
  .botanical-grid { max-width: 1200px; margin: 0 auto; padding: 0 64px; display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 56px 40px;
    align-items: start; }

  .project-card { display: block; cursor: pointer; }
  button.project-card { width: 100%; padding: 0; border: none; background: none;
    text-align: left; font: inherit; color: inherit; }
  .project-card__image-wrap { width: 100%; border-radius: 12px; overflow: hidden;
    background: #f0efec; aspect-ratio: 4 / 3; position: relative; display: flex;
    align-items: center; justify-content: center; }
  .project-card__image { width: 100%; height: 100%; object-fit: cover; display: block;
    transition: transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .project-card:hover .project-card__image { transform: scale(1.04); }
  .project-card__placeholder { width: 100%; height: 100%;
    background: linear-gradient(135deg, #e8e5e0 0%, #d8d4ce 100%); }
  .project-card__title { font-family: var(--font-sans); font-size: 18px; font-weight: 600;
    letter-spacing: -0.01em; color: #111; line-height: 1.35; margin: 24px 2px 0; }
  .project-card__text { font-family: var(--font-sans); font-size: 14px;
    line-height: 1.7; color: #666; margin: 8px 2px 0; }

  @media (max-width: 900px) {
    .botanical-grid { padding: 0 32px; }
  }
  @media (max-width: 560px) {
    .projects-section { padding: 64px 0 80px; }
    .botanical-grid { padding: 0 24px; }
  }
`;

const GallerySection = ({ category, album, onOpenArticle }) => (
  <section id="gallery" className="projects-section">
    <style>{galleryStyles}</style>
    {category === 'Photography' ? (
      <PhotographyGrid album={album} />
    ) : (
      <BotanicalGrid items={botanicalItems} onOpen={onOpenArticle} />
    )}
  </section>
);

// ─── AboutSection ─────────────────────────────────────────────────────────────
const AboutSection = () => {
  const textStyle = { lineHeight: '1.8', color: '#666', marginBottom: '20px', fontSize: '17px' };

  return (
    <section id="about" style={{ padding: '140px 0', backgroundColor: '#f8f9fa' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 64px' }}>
        <div
          className="grid-responsive"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}
        >
          <div>
            <h3
              style={{
                fontSize: '36px',
                fontWeight: '500',
                letterSpacing: '-0.02em',
                color: '#111',
                marginBottom: '32px',
              }}
            >
              About
            </h3>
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
  const labelStyle = { fontWeight: '600', marginBottom: '12px', color: '#1a1a1a', fontSize: '15px' };
  const linkStyle = { color: '#666', textDecoration: 'none', transition: 'color 0.3s ease', fontSize: '15px' };

  return (
    <section id="contact" style={{ padding: '140px 0', backgroundColor: 'white', textAlign: 'center' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 64px' }}>
        <h3
          style={{
            fontSize: '36px',
            fontWeight: '500',
            letterSpacing: '-0.02em',
            color: '#111',
            marginBottom: '72px',
          }}
        >
          Contact
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px' }}>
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
            <a href="#" style={{ ...linkStyle, display: 'block', marginBottom: '8px' }}>Behance</a>
            <a href="#" style={{ ...linkStyle, display: 'block' }}>Instagram</a>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Portfolio (Main App) ─────────────────────────────────────────────────────
// Fonts: Inter for the interface, Source Serif 4 for long-form reading.
// (If you prefer, move this @import into public/index.html as a <link> tag.)
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap');

  :root {
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    --font-serif: 'Source Serif 4', Georgia, 'Times New Roman', serif;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: var(--font-sans);
    line-height: 1.6;
    color: #333;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  html { scroll-behavior: smooth; }
  button:focus-visible, a:focus-visible { outline: 2px solid #111; outline-offset: 3px; }
  ::-webkit-scrollbar { height: 8px; }
  ::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 4px; }
  ::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: #a8a8a8; }
  @media (max-width: 768px) {
    .grid-responsive { grid-template-columns: 1fr !important; gap: 48px !important; }
    #about, #contact { padding: 80px 0 !important; }
    #about > div, #contact > div { padding: 0 24px !important; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    * { transition: none !important; }
  }
`;

const Portfolio = () => {
  const [category, setCategory] = useState('Botanical Practice');
  const [album, setAlbum] = useState(null);
  const [articleId, setArticleId] = useState(null);

  // Make the browser back button close an article
  useEffect(() => {
    const onPop = (e) => {
      setArticleId((e.state && e.state.articleId) || null);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const openArticle = (id) => {
    window.history.pushState({ articleId: id }, '');
    setArticleId(id);
    setCategory('Botanical Practice');
    window.scrollTo(0, 0);
  };

  const leaveArticle = () => setArticleId(null);

  const backToGrid = () => {
    if (window.history.state && window.history.state.articleId) {
      window.history.back(); // popstate handler closes the article
    } else {
      setArticleId(null);
      window.scrollTo(0, 0);
    }
  };

  const article = botanicalItems.find((i) => i.id === articleId);

  return (
    <>
      <style>{globalStyles}</style>
      <div className="test">
        <Sidebar
          category={category}
          onSelect={setCategory}
          album={album}
          onSelectAlbum={setAlbum}
          inArticle={Boolean(article)}
          onLeaveArticle={leaveArticle}
        />
        <main className="page-content">
          {article ? (
            <ArticlePage
              item={article}
              others={botanicalItems.filter((i) => i.id !== article.id)}
              onBack={backToGrid}
              onOpen={openArticle}
            />
          ) : (
            <>
              <GallerySection
                category={category}
                album={album}
                onOpenArticle={openArticle}
              />
              <AboutSection />
              <ContactSection />
            </>
          )}
        </main>
      </div>
    </>
  );
};

export default Portfolio;