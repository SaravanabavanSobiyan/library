import { useI18n } from '../i18n.jsx';
export default function About() {
  const { t } = useI18n();
  return (
    <div className="container section about">
      <img src="/logo.png" alt="" width="180" height="180" />
      <div>
        <h1 className="page-title">{t('aboutTitle')}</h1>
        <p>{t('aboutP1')}</p><p>{t('aboutP2')}</p><p>{t('aboutP3')}</p>
        <p className="muted-s"><b>{t('council')}</b><br />{t('secretariat')}</p>
      </div>
    </div>
  );
}
