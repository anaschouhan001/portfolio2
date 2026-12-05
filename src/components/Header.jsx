import { useMemo, useState } from 'react';
import { links, nav } from '../data.js';
import { useActiveSection, useScrollProgress, useTheme } from '../hooks.js';
import { Icon } from './ui.jsx';

export default function Header() {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const ids = useMemo(() => nav.map(n => n.id), []);
  const active = useActiveSection(ids);
  const progress = useScrollProgress();

  return (
    <header className="topbar">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="container topbar-inner">
        <a href="#home" className="brand" aria-label="Mohd Anas, back to top">
          <span className="brand-mark">MA</span>
          <span className="brand-name">Mohd Anas</span>
        </a>

        <nav className={`nav${open ? ' open' : ''}`} id="nav" aria-label="Sections">
          {nav.map(n => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? 'active' : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            <Icon name={theme === 'dark' ? 'fa-sun' : 'fa-moon'} />
          </button>
          <a className="btn btn-primary btn-sm hide-sm" href={links.resume} target="_blank" rel="noopener">
            Resume <Icon name="fa-arrow-up-right-from-square" />
          </a>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="nav"
          >
            <Icon name={open ? 'fa-xmark' : 'fa-bars'} />
          </button>
        </div>
      </div>
    </header>
  );
}
