import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useI18n } from '../i18n.jsx';
export default function SearchBar({ initial = '' }) {
  const [q, setQ] = useState(initial);
  const nav = useNavigate();
  const { t } = useI18n();
  return (
    <form className="search" onSubmit={e => { e.preventDefault(); nav(`/library${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`); }}>
      <Search size={20} />
      <input value={q} onChange={e => setQ(e.target.value)} placeholder={t('search')} aria-label={t('search')} />
      <button className="btn">{t('searchBtn')}</button>
    </form>
  );
}
