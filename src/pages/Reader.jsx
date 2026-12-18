import { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as pdfjs from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize, MoonStar, Download, X, MoveHorizontal } from 'lucide-react';
import { asset, downloadUrl, getBook } from '../library.js';
import { useI18n } from '../i18n.jsx';

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

export default function Reader() {
  const { id } = useParams();
  const { t, pick } = useI18n();
  const [book, setBook] = useState(null);
  const [pdf, setPdf] = useState(null);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [night, setNight] = useState(false);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState('');
  const [progress, setProgress] = useState(0);
  const canvas = useRef(null), wrap = useRef(null), task = useRef(null), touch = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => { getBook(id).then(setBook).catch(() => setErr(t('error'))); }, [id]); // eslint-disable-line

  useEffect(() => {
    if (!book) return;
    const loading = pdfjs.getDocument({ url: asset(book.pdfUrl), rangeChunkSize: 1 << 18 });
    loading.onProgress = p => p.total && setProgress(Math.round((p.loaded / p.total) * 100));
    loading.promise.then(doc => {
      setPdf(doc);
      const saved = Number(localStorage.getItem(`acc_page_${id}`)) || 1;
      setPage(Math.min(Math.max(1, saved), doc.numPages));
    }).catch(() => setErr(t('error')));
    return () => { loading.destroy(); };
  }, [book, id]); // eslint-disable-line

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el); setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!pdf || !width) return;
    let cancelled = false;
    setBusy(true);
    pdf.getPage(page).then(p => {
      if (cancelled) return;
      const base = p.getViewport({ scale: 1 });
      const fit = Math.min((width - 24) / base.width, 2.2);
      const vp = p.getViewport({ scale: fit * zoom });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const c = canvas.current;
      c.width = Math.floor(vp.width * dpr); c.height = Math.floor(vp.height * dpr);
      c.style.width = `${Math.floor(vp.width)}px`; c.style.height = `${Math.floor(vp.height)}px`;
      task.current?.cancel();
      task.current = p.render({ canvasContext: c.getContext('2d'), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null });
      return task.current.promise.then(() => { if (!cancelled) setBusy(false); });
    }).catch(() => {});
    localStorage.setItem(`acc_page_${id}`, page);
    return () => { cancelled = true; };
  }, [pdf, page, zoom, width, id]);

  const total = pdf?.numPages || 0;
  const go = useCallback(n => { setPage(p => Math.min(Math.max(1, typeof n === 'function' ? n(p) : n), total || 1)); wrap.current?.scrollTo({ top: 0 }); }, [total]);
  useEffect(() => {
    const k = e => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(p => p + 1);
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(p => p - 1);
      if (e.key === '+' || e.key === '=') setZoom(z => Math.min(3, +(z + 0.25).toFixed(2)));
      if (e.key === '-') setZoom(z => Math.max(0.5, +(z - 0.25).toFixed(2)));
    };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [go]);

  const fullscreen = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  const onTouchStart = e => { touch.current = e.touches.length === 1 ? e.touches[0].clientX : null; };
  const onTouchEnd = e => {
    if (touch.current == null || zoom > 1.05) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 70) go(p => p + (dx < 0 ? 1 : -1));
    touch.current = null;
  };

  return (
    <div className={`reader ${night ? 'night' : ''}`}>
      <div className="r-bar">
        <Link to={`/books/${id}`} className="icon-btn" aria-label={t('close')}><X size={20} /></Link>
        <div className="r-title">{book ? pick(book.title, book.titleTamil) : t('loading')}</div>
        <div className="r-ctrl">
          <button className="icon-btn" onClick={() => go(p => p - 1)} disabled={page <= 1} aria-label={t('prev')}><ChevronLeft size={20} /></button>
          <span className="r-page"><input type="number" min="1" max={total || 1} value={page} onChange={e => go(Number(e.target.value) || 1)} aria-label={t('page')} /> / {total || '–'}</span>
          <button className="icon-btn" onClick={() => go(p => p + 1)} disabled={page >= total} aria-label={t('next')}><ChevronRight size={20} /></button>
        </div>
        <div className="r-ctrl r-extra">
          <button className="icon-btn" onClick={() => setZoom(z => Math.max(0.5, +(z - 0.25).toFixed(2)))} aria-label={t('zoomOut')}><ZoomOut size={19} /></button>
          <button className="icon-btn" onClick={() => setZoom(1)} aria-label={t('fit')}><MoveHorizontal size={19} /></button>
          <button className="icon-btn" onClick={() => setZoom(z => Math.min(3, +(z + 0.25).toFixed(2)))} aria-label={t('zoomIn')}><ZoomIn size={19} /></button>
          <button className={`icon-btn ${night ? 'on' : ''}`} onClick={() => setNight(!night)} aria-label={t('night')}><MoonStar size={19} /></button>
          <button className="icon-btn" onClick={fullscreen} aria-label={t('fullscreen')}><Maximize size={19} /></button>
          {book && <a className="icon-btn" href={downloadUrl(book._id)} download={`${book.seedKey}.pdf`} aria-label={t('download')}><Download size={19} /></a>}
        </div>
      </div>
      <div className="r-stage" ref={wrap} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {err && <p className="state">{err}</p>}
        {!err && !pdf && <p className="state">{t('loading')} {progress ? `${progress}%` : ''}</p>}
        <canvas ref={canvas} className={busy ? 'busy' : ''} />
      </div>
    </div>
  );
}
