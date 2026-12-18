import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ScrollText, FlaskConical, Sprout } from 'lucide-react';
import { getLibraryMeta, getBooks } from '../library.js';
import { useI18n } from '../i18n.jsx';
import BookCard from '../components/BookCard.jsx';
import SearchBar from '../components/SearchBar.jsx';

const icons = [ScrollText, FlaskConical, Sprout, Leaf];
const featuredBookIds = new Set([
  'agathiyar-vaithya-vallathi-600',
  'bogar-vaithiya-kaviyam-1000',
  'noiyilla-neri',
  'gunapadam-first-part',
  'gunapadam-volume-1',
]);

export default function Home() {
  const { t } = useI18n();
  const [meta, setMeta] = useState(null);
  const [featured, setFeatured] = useState([]);
  const [recent, setRecent] = useState([]);
  useEffect(() => {
    getLibraryMeta().then(setMeta);
    getBooks({ limit: 60 }).then(d => setFeatured(d.items.filter(book => featuredBookIds.has(book._id))));
    getBooks({ sort: 'new', limit: 8 }).then(d => setRecent(d.items));
  }, []);
  const stats = meta
    ? [[meta.totals.books, t('books')], ...(meta.totals.pages === null ? [] : [[meta.totals.pages.toLocaleString(), t('pages')]])]
    : [];
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-in">
          <div className="hero-text">
            <span className="kicker">{t('heroKicker')}</span>
            <h1>{t('heroTitle')}</h1>
            <p>{t('heroText')}</p>
            <SearchBar />
            {stats.length > 0 && <div className="stats">{stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>}
          </div>
          <div className="hero-art"><div className="halo" /><img src="/logo.png" alt="Ayurvedic Conservation Council emblem" width="420" height="420" /></div>
        </div>
      </section>

      {meta?.categories?.length > 0 && (
        <section className="container section">
          <div className="sec-head"><h2>{t('browse')}</h2></div>
          <div className="cats">
            {meta.categories.map((c, i) => { const I = icons[i % icons.length]; return (
              <Link key={c.name} to={`/library?category=${encodeURIComponent(c.name)}`} className="cat"><I size={22} /><b>{c.name}</b><span>{c.count}</span></Link>); })}
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section className="container section">
          <div className="sec-head"><h2>{t('featured')}</h2><Link to="/library" className="more">{t('viewAll')} <ArrowRight size={16} /></Link></div>
          <div className="grid">{featured.map(b => <BookCard key={b._id} book={b} />)}</div>
        </section>
      )}

      {recent.length > 0 && (
        <section className="container section">
          <div className="sec-head"><h2>{t('recent')}</h2><Link to="/library" className="more">{t('viewAll')} <ArrowRight size={16} /></Link></div>
          <div className="grid">{recent.map(b => <BookCard key={b._id} book={b} />)}</div>
        </section>
      )}
    </>
  );
}
