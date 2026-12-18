import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getBooks, getLibraryMeta } from '../library.js';
import { useI18n } from '../i18n.jsx';
import BookCard from '../components/BookCard.jsx';
import SearchBar from '../components/SearchBar.jsx';

export default function Library() {
  const { t } = useI18n();
  const [sp, setSp] = useSearchParams();
  const q = sp.get('q') || '', category = sp.get('category') || '', language = sp.get('language') || '', sort = sp.get('sort') || 'new', page = Number(sp.get('page')) || 1;
  const [data, setData] = useState(null);
  const [meta, setMeta] = useState(null);
  const [err, setErr] = useState(false);
  useEffect(() => { getLibraryMeta().then(setMeta); }, []);
  useEffect(() => {
    setData(null); setErr(false);
    getBooks({ q, category, language, sort, page, limit: 12 }).then(setData).catch(() => setErr(true));
  }, [q, category, language, sort, page]);
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); if (k !== 'page') n.delete('page'); setSp(n); };

  return (
    <div className="container section">
      <h1 className="page-title">{t('library')}</h1>
      <SearchBar key={q} initial={q} />
      <div className="filters">
        <div className="pills">
          <button className={`pill ${!category ? 'on' : ''}`} onClick={() => set('category', '')}>{t('all')}</button>
          {meta?.categories.map(c => <button key={c.name} className={`pill ${category === c.name ? 'on' : ''}`} onClick={() => set('category', c.name)}>{c.name} <small>{c.count}</small></button>)}
        </div>
        <div className="selects">
          {meta?.languages.length > 1 && (
            <select value={language} onChange={e => set('language', e.target.value)} aria-label={t('language')}>
              <option value="">{t('allLangs')}</option>{meta.languages.map(l => <option key={l}>{l}</option>)}
            </select>)}
          <select value={sort} onChange={e => set('sort', e.target.value)} aria-label={t('sortBy')}>
            <option value="new">{t('sortNew')}</option><option value="title">{t('sortTitle')}</option><option value="year">{t('sortYear')}</option>
          </select>
        </div>
      </div>
      {err && <p className="state">{t('error')}</p>}
      {!data && !err && <div className="grid">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="card skeleton" />)}</div>}
      {data && (<>
        <p className="count">{data.total} {t('results')}</p>
        {data.items.length === 0 ? <p className="state">{t('noResults')}</p> : <div className="grid">{data.items.map(b => <BookCard key={b._id} book={b} />)}</div>}
        {data.pages > 1 && (
          <div className="pager">
            <button className="btn ghost" disabled={page <= 1} onClick={() => set('page', page - 1)}>{t('prev')}</button>
            <span>{page} {t('of')} {data.pages}</span>
            <button className="btn ghost" disabled={page >= data.pages} onClick={() => set('page', page + 1)}>{t('next')}</button>
          </div>)}
      </>)}
    </div>
  );
}
