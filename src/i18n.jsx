import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const dict = {
  en: {
    home: 'Home', library: 'Library', about: 'About', admin: 'Admin', signin: 'Sign in', signout: 'Sign out',
    council: 'Ayurvedic Conservation Council', secretariat: 'Divisional Secretariat · Valikamam West, Chankanai',
    heroKicker: 'Digital Library', heroTitle: 'Preserving the healing wisdom of Siddha & Ayurveda',
    heroText: 'Read rare palm-leaf-era medical texts, formularies and classics — digitised and kept freely accessible for physicians, students and the community.',
    search: 'Search by title, author or topic…', searchBtn: 'Search',
    books: 'Books', pages: 'Pages', reads: 'Reads', downloads: 'Downloads',
    featured: 'Featured treasures', recent: 'Recently added', browse: 'Browse by category', viewAll: 'View all',
    read: 'Read online', download: 'Download PDF', back: 'Back', details: 'Details',
    author: 'Author', year: 'Year', publisher: 'Publisher', language: 'Language', category: 'Category', source: 'Source', pagesLabel: 'Pages',
    all: 'All', allLangs: 'All languages', sortBy: 'Sort', sortNew: 'Newest', sortTitle: 'Title A–Z', sortPopular: 'Most read', sortYear: 'Oldest first',
    results: 'results', noResults: 'No books found. Try a different search.', loading: 'Loading…', error: 'Something went wrong.',
    prev: 'Previous', next: 'Next', page: 'Page', of: 'of', zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Fit width', night: 'Night reading', fullscreen: 'Fullscreen', close: 'Close',
    aboutTitle: 'About this library',
    aboutP1: 'The Ayurvedic Conservation Council of the Divisional Secretariat, Valikamam West (Chankanai) works to safeguard the traditional medical heritage of the Jaffna peninsula — Siddha, Ayurveda and the knowledge of our village physicians.',
    aboutP2: 'This digital library gathers rare printed books and manuscripts so that they are not lost to time. Texts are shown as scanned images of the original pages. New titles are added regularly.',
    aboutP3: 'Many of these works are centuries-old formularies. They are provided for study and cultural preservation only and are not a substitute for qualified medical advice.',
    contact: 'Contact', rights: 'All books are provided for education and heritage preservation.',
    email: 'Email', password: 'Password', adminTitle: 'Library administration', manage: 'Manage books', addBook: 'Add book', edit: 'Edit', delete: 'Delete', save: 'Save', cancel: 'Cancel',
    confirmDelete: 'Delete this book and its files permanently?', title: 'Title', titleTamil: 'Title (Tamil)', authorTamil: 'Author (Tamil)', description: 'Description', descriptionTamil: 'Description (Tamil)', tags: 'Tags (comma separated)',
    pdfFile: 'PDF file', coverFile: 'Cover image (optional)', isFeatured: 'Show in featured shelf', keepFile: 'Leave empty to keep the current file', uploading: 'Uploading',
    toggleTheme: 'Toggle theme', changePw: 'Change password', current: 'Current password', newPw: 'New password (min 8)', pwChanged: 'Password updated',
  },
  ta: {
    home: 'முகப்பு', library: 'நூலகம்', about: 'எங்களைப் பற்றி', admin: 'நிர்வாகம்', signin: 'உள்நுழை', signout: 'வெளியேறு',
    council: 'ஆயுர்வேத பாதுகாப்பு சபை', secretariat: 'பிரதேச செயலகம் · வலிகாமம் மேற்கு, சங்கானை',
    heroKicker: 'மின்னூலகம்', heroTitle: 'சித்த, ஆயுர்வேத மருத்துவ ஞானத்தைப் பாதுகாப்போம்',
    heroText: 'அரிய மருத்துவ நூல்களையும் மருந்து முறைகளையும் மின்னாக்கம் செய்து, மருத்துவர்களும் மாணவர்களும் மக்களும் இலவசமாக வாசிக்கலாம்.',
    search: 'தலைப்பு, ஆசிரியர் அல்லது தலைப்பின் மூலம் தேடுக…', searchBtn: 'தேடு',
    books: 'நூல்கள்', pages: 'பக்கங்கள்', reads: 'வாசிப்புகள்', downloads: 'பதிவிறக்கங்கள்',
    featured: 'சிறப்பு நூல்கள்', recent: 'புதிதாக சேர்க்கப்பட்டவை', browse: 'வகை வாரியாக', viewAll: 'அனைத்தையும் காண்க',
    read: 'இணையத்தில் வாசிக்க', download: 'PDF பதிவிறக்கம்', back: 'பின்செல்', details: 'விவரங்கள்',
    author: 'ஆசிரியர்', year: 'ஆண்டு', publisher: 'வெளியீடு', language: 'மொழி', category: 'வகை', source: 'மூலம்', pagesLabel: 'பக்கங்கள்',
    all: 'அனைத்தும்', allLangs: 'அனைத்து மொழிகளும்', sortBy: 'வரிசை', sortNew: 'புதியவை', sortTitle: 'தலைப்பு (அ–ஃ)', sortPopular: 'அதிகம் வாசிக்கப்பட்டவை', sortYear: 'பழையவை முதலில்',
    results: 'முடிவுகள்', noResults: 'நூல்கள் எதுவும் கிடைக்கவில்லை. வேறு சொல்லால் தேடுங்கள்.', loading: 'ஏற்றுகிறது…', error: 'ஏதோ பிழை ஏற்பட்டது.',
    prev: 'முந்தைய', next: 'அடுத்த', page: 'பக்கம்', of: '/', zoomIn: 'பெரிதாக்கு', zoomOut: 'சிறிதாக்கு', fit: 'அகலத்திற்கு பொருத்து', night: 'இரவு வாசிப்பு', fullscreen: 'முழுத்திரை', close: 'மூடு',
    aboutTitle: 'இந்த நூலகம் பற்றி',
    aboutP1: 'வலிகாமம் மேற்கு (சங்கானை) பிரதேச செயலகத்தின் ஆயுர்வேத பாதுகாப்பு சபை, யாழ்ப்பாணக் குடாநாட்டின் பாரம்பரிய மருத்துவ மரபான சித்தம், ஆயுர்வேதம் மற்றும் கிராம வைத்தியர்களின் அறிவைப் பாதுகாக்கப் பணியாற்றுகிறது.',
    aboutP2: 'காலத்தால் அழிந்து போகாதவாறு அரிய அச்சு நூல்களையும் சுவடிகளையும் இந்த மின்னூலகம் ஒன்றிணைக்கிறது. நூல்கள் மூலப் பக்கங்களின் ஸ்கேன் படங்களாகக் காட்டப்படும். புதிய நூல்கள் தொடர்ந்து சேர்க்கப்படும்.',
    aboutP3: 'இவற்றில் பல நூல்கள் பல நூற்றாண்டு பழமையான மருந்து முறைகள். இவை கற்றலுக்கும் பண்பாட்டுப் பாதுகாப்புக்கும் மட்டுமே; தகுதி வாய்ந்த மருத்துவ ஆலோசனைக்கு மாற்றல்ல.',
    contact: 'தொடர்புக்கு', rights: 'அனைத்து நூல்களும் கல்வி மற்றும் மரபுப் பாதுகாப்பு நோக்கில் வழங்கப்படுகின்றன.',
    email: 'மின்னஞ்சல்', password: 'கடவுச்சொல்', adminTitle: 'நூலக நிர்வாகம்', manage: 'நூல்களை நிர்வகி', addBook: 'நூல் சேர்', edit: 'திருத்து', delete: 'நீக்கு', save: 'சேமி', cancel: 'ரத்து',
    confirmDelete: 'இந்த நூலையும் கோப்புகளையும் நிரந்தரமாக நீக்கவா?', title: 'தலைப்பு', titleTamil: 'தலைப்பு (தமிழ்)', authorTamil: 'ஆசிரியர் (தமிழ்)', description: 'விளக்கம்', descriptionTamil: 'விளக்கம் (தமிழ்)', tags: 'குறிச்சொற்கள் (கமாவால் பிரிக்கவும்)',
    pdfFile: 'PDF கோப்பு', coverFile: 'அட்டைப் படம் (விருப்பம்)', isFeatured: 'சிறப்பு நூல்களில் காட்டு', keepFile: 'தற்போதைய கோப்பை வைத்திருக்க காலியாக விடுங்கள்', uploading: 'பதிவேற்றுகிறது',
    toggleTheme: 'தீம் மாற்று', changePw: 'கடவுச்சொல் மாற்று', current: 'தற்போதைய கடவுச்சொல்', newPw: 'புதிய கடவுச்சொல் (குறைந்தது 8)', pwChanged: 'கடவுச்சொல் புதுப்பிக்கப்பட்டது',
  },
};

const Ctx = createContext();
export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('acc_lang') || 'en');
  useEffect(() => { localStorage.setItem('acc_lang', lang); document.documentElement.lang = lang; }, [lang]);
  const t = useCallback(k => dict[lang][k] ?? dict.en[k] ?? k, [lang]);
  // pick Tamil field when UI is Tamil and it exists
  const pick = useCallback((en, ta) => (lang === 'ta' && ta ? ta : en) || ta || '', [lang]);
  return <Ctx.Provider value={{ lang, setLang, t, pick }}>{children}</Ctx.Provider>;
}
export const useI18n = () => useContext(Ctx);
