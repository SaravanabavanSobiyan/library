import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpenText, Download, ArrowLeft } from 'lucide-react';
import { downloadUrl, getBook } from '../library.js';
import { useI18n } from '../i18n.jsx';
import { Cover } from '../components/BookCard.jsx';

export default function BookDetail() {
  const { id } = useParams();
  const { t, pick } = useI18n();
  const [book, setBook] = useState(null);
  const [err, setErr] = useState(false);
  useEffect(() => { setBook(null); setErr(false); getBook(id).then(setBook).catch(() => setErr(true)); }, [id]);
  if (err) return <div className="container section"><p className="state">{t('error')}</p><Link to="/library" className="btn ghost">{t('back')}</Link></div>;
  if (!book) return <div className="container section"><p className="state">{t('loading')}</p></div>;
  const main = pick(book.title, book.titleTamil);
  const alt = main === book.title ? book.titleTamil : book.title;
  const rows = [
    [t('author'), pick(book.author, book.authorTamil)], [t('category'), book.category], [t('language'), book.language],
    [t('year'), book.year], [t('publisher'), book.publisher], [t('pagesLabel'), book.pages || ''],
  ].filter(r => r[1]);
  return (
    <div className="container section detail">
      <Link to="/library" className="back"><ArrowLeft size={16} /> {t('back')}</Link>
      <div className="detail-grid">
        <Cover book={book} className="big" />
        <div>
          <span className="chip">{book.category}</span>
          <h1 className="d-title">{main}</h1>
          {alt && alt !== main && <p className="d-sub">{alt}</p>}
          <p className="d-desc">{pick(book.description, book.descriptionTamil)}</p>
          <div className="actions">
            <Link to={`/read/${book._id}`} className="btn"><BookOpenText size={18} /> {t('read')}</Link>
            <a href={downloadUrl(book._id)} download={`${book.seedKey}.pdf`} className="btn ghost"><Download size={18} /> {t('download')}</a>
          </div>
          <dl className="facts">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
    </div>
  );
}
