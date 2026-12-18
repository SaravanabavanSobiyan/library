import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { asset } from '../library.js';
import { useI18n } from '../i18n.jsx';

export function Cover({ book, className = '' }) {
  const { pick } = useI18n();
  return (
    <div className={`cover ${className}`}>
      {book.coverUrl
        ? <img src={asset(book.coverUrl)} alt={pick(book.title, book.titleTamil)} loading="lazy" />
        : <div className="cover-ph"><BookOpen size={28} /><span>{pick(book.title, book.titleTamil)}</span></div>}
    </div>
  );
}

export default function BookCard({ book }) {
  const { pick, t } = useI18n();
  return (
    <Link to={`/books/${book._id}`} className="card">
      <Cover book={book} />
      <div className="card-body">
        <span className="chip">{book.category}</span>
        <h3 className={pick(book.title, book.titleTamil) === book.titleTamil ? 'ta' : ''}>{pick(book.title, book.titleTamil)}</h3>
        <p className="meta">{pick(book.author, book.authorTamil)}{book.year ? ` · ${book.year}` : ''}</p>
        {book.pages > 0 && <p className="meta-s">{book.pages} {t('pages').toLowerCase()}</p>}
      </div>
    </Link>
  );
}
