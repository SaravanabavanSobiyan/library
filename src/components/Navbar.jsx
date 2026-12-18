import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, Languages } from 'lucide-react';
import { useI18n } from '../i18n.jsx';

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light');
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  const toggle = () => {
    const n = theme === 'dark' ? 'light' : 'dark';
    setTheme(n); document.documentElement.dataset.theme = n; localStorage.setItem('acc_theme', n);
  };
  return (
    <header className="nav">
      <div className="container nav-in">
        <Link to="/" className="brand" aria-label="Home">
          <img src="/logo.png" alt="" width="46" height="46" />
          <span><b>{t('council')}</b><small>{t('secretariat')}</small></span>
        </Link>
        <nav className={`links ${open ? 'open' : ''}`}>
          <NavLink to="/" end>{t('home')}</NavLink>
          <NavLink to="/library">{t('library')}</NavLink>
          <NavLink to="/about">{t('about')}</NavLink>
        </nav>
        <div className="tools">
          <button className="icon-btn lang" onClick={() => setLang(lang === 'en' ? 'ta' : 'en')} title="Language"><Languages size={18} /><span>{lang === 'en' ? 'தமிழ்' : 'EN'}</span></button>
          <button className="icon-btn" onClick={toggle} aria-label={t('toggleTheme')}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
  );
}
