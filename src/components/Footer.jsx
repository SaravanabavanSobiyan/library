import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="container foot-in">
        <div className="foot-brand">
          <img src="/logo.png" alt="" width="64" height="64" />
          <div><b>{t('council')}</b><p>{t('secretariat')}</p><p className="muted-s">{t('rights')}</p></div>
        </div>
        <div className="foot-links">
          <Link to="/library">{t('library')}</Link><Link to="/about">{t('about')}</Link>
        </div>
      </div>
      <div className="container copy">© {new Date().getFullYear()} {t('council')}</div>
    </footer>
  );
}
