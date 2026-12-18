import seedBooks from './data/books.json';

const pdfFiles = import.meta.glob('./data/pdfs/*.pdf', {
  eager: true,
  import: 'default',
  query: '?url',
});
const coverFiles = import.meta.glob('./data/covers/*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
});

function bundledAsset(files, folder, filename) {
  const path = `${folder}${filename}`;
  const url = files[path];
  if (!url) throw new Error(`Missing bundled library asset: ${path}`);
  return url;
}

const books = seedBooks.map(({ pdf, pdfUrl, cover, ...book }) => ({
  ...book,
  _id: book.seedKey,
  pdfUrl: pdfUrl || bundledAsset(pdfFiles, './data/pdfs/', pdf),
  coverUrl: cover ? bundledAsset(coverFiles, './data/covers/', cover) : '',
}));

const bookById = new Map(books.map(book => [book._id, book]));

export function getLibraryMeta() {
  const categories = new Map();
  const languages = new Set();
  let pages = 0;
  let completePageCount = true;
  for (const book of books) {
    categories.set(book.category, (categories.get(book.category) || 0) + 1);
    if (book.language) languages.add(book.language);
    if (Number(book.pages) > 0) pages += Number(book.pages);
    else completePageCount = false;
  }
  return Promise.resolve({
    categories: [...categories].map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
    languages: [...languages].sort(),
    totals: { books: books.length, pages: completePageCount ? pages : null },
  });
}

export function getBooks(params = {}) {
  const query = String(params.q || '').trim().toLocaleLowerCase();
  const category = String(params.category || '');
  const language = String(params.language || '');
  const featured = params.featured === 'true';
  const filtered = books.filter(book => {
    if (category && book.category !== category) return false;
    if (language && book.language !== language) return false;
    if (featured && !book.featured) return false;
    if (!query) return true;
    return [
      book.title, book.titleTamil, book.author, book.authorTamil,
      book.description, book.descriptionTamil, book.category, ...(book.tags || []),
    ].some(value => String(value || '').toLocaleLowerCase().includes(query));
  });

  if (params.sort === 'title') filtered.sort((a, b) => a.title.localeCompare(b.title));
  if (params.sort === 'year') filtered.sort((a, b) => String(a.year || '').localeCompare(String(b.year || ''), undefined, { numeric: true }));

  const page = Math.max(1, Number.parseInt(params.page, 10) || 1);
  const limit = Math.max(1, Math.min(60, Number.parseInt(params.limit, 10) || 12));
  const total = filtered.length;
  return Promise.resolve({
    items: filtered.slice((page - 1) * limit, page * limit),
    total,
    page,
    pages: Math.max(1, Math.ceil(total / limit)),
  });
}

export function getBook(id) {
  const book = bookById.get(String(id));
  return book ? Promise.resolve(book) : Promise.reject(new Error('Book not found'));
}

export const asset = url => url || '';
export const downloadUrl = id => bookById.get(String(id))?.pdfUrl || '';
