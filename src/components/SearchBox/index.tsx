import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

interface SearchEntry {
  t: string;
  u: string;
  c: string;
}

interface ResultItem {
  entry: SearchEntry;
  score: number;
  snippet: string;
}

let cachedItems: SearchEntry[] | null = null;

const HOT_WORDS = ['5V/3A', '串口', 'Google Drive', 'Mind@123', 'NPU', 'GPIO', 'OpenWrt', '镜像烧录'];

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildHighlightNodes(text: string, tokens: string[], keyPrefix: string): React.ReactNode[] {
  if (!tokens.length) return [text];
  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);
  return parts.map((part, i) => {
    const isHit = i % 2 === 1;
    return isHit ? <mark key={`${keyPrefix}-${i}`}>{part}</mark> : <React.Fragment key={`${keyPrefix}-${i}`}>{part}</React.Fragment>;
  });
}

function searchItems(items: SearchEntry[], query: string): ResultItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const results: ResultItem[] = [];

  for (const entry of items) {
    const titleLower = entry.t.toLowerCase();
    const contentLower = entry.c.toLowerCase();
    const urlLower = entry.u.toLowerCase();

    let ok = true;
    for (const tok of tokens) {
      if (!titleLower.includes(tok) && !contentLower.includes(tok) && !urlLower.includes(tok)) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;

    let score = 0;
    for (const tok of tokens) {
      if (titleLower === tok) score += 120;
      else if (titleLower.includes(tok)) score += 45;
      if (urlLower.includes(tok)) score += 10;
      const matchCount = contentLower.split(tok).length - 1;
      score += Math.min(matchCount, 12) * 3;
    }

    // find first occurrence position for snippet
    let firstPos = -1;
    for (const tok of tokens) {
      const p = contentLower.indexOf(tok);
      if (p !== -1 && (firstPos === -1 || p < firstPos)) firstPos = p;
    }
    let snippet = entry.c;
    if (firstPos !== -1) {
      const start = Math.max(0, firstPos - 40);
      const end = Math.min(entry.c.length, firstPos + 110);
      snippet = (start > 0 ? '…' : '') + entry.c.slice(start, end) + (end < entry.c.length ? '…' : '');
    } else {
      snippet = entry.c.slice(0, 120) + (entry.c.length > 120 ? '…' : '');
    }

    results.push({entry, score, snippet});
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, 25);
}

function getBreadcrumb(u: string): string {
  if (u.startsWith('/docs/products/')) {
    const parts = u.split('/');
    return parts.length >= 5 ? parts[3] : '产品文档';
  }
  if (u.startsWith('/docs/community-guides')) return '社区折腾';
  return '通用文档';
}

export default function SearchButton(): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<SearchEntry[] | null>(cachedItems);
  const [loading, setLoading] = useState(false);
  const [loadErr, setLoadErr] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [mounted, setMounted] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const indexUrl = useBaseUrl('/search-index.json');

  useEffect(() => {
    setMounted(true);
  }, []);

  const loadIndex = useCallback(() => {
    if (cachedItems || loading) return;
    setLoading(true);
    setLoadErr(false);
    fetch(indexUrl)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((data) => {
        cachedItems = data.items || [];
        setItems(cachedItems);
        setLoading(false);
      })
      .catch(() => {
        setLoadErr(true);
        setLoading(false);
      });
  }, [indexUrl, loading]);

  const openModal = useCallback(() => {
    setOpen(true);
    loadIndex();
  }, [loadIndex]);

  // Global hotkeys: Ctrl+K / Cmd+K toggle, '/' open when not in input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          openModal();
        }
      } else if (e.key === '/' && !open) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          e.preventDefault();
          openModal();
        }
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, openModal]);

  // Body scroll lock & autofocus
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 30);
      return () => {
        document.body.style.overflow = prev;
      };
    }
    return undefined;
  }, [open]);

  const results = useMemo(() => {
    if (!items || !query.trim()) return [];
    return searchItems(items, query);
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    }
  };

  // Use Docusaurus baseUrl helper via Link click for normal clicks; for Enter simulate click on active anchor
  const onModalKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault();
      const container = resultsRef.current;
      const link = container?.querySelectorAll('a')[activeIdx] as HTMLAnchorElement | undefined;
      link?.click();
    }
  };

  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const modalContent = open ? (
    <div className={styles.backdrop} onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="文档搜索" onKeyDown={onModalKeyDown}>
        <div className={styles.inputRow}>
          <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            className={styles.input}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') onInputKeyDown(e); }}
            placeholder="搜索型号、参数、命令或教程内容…"
            aria-label="搜索文档内容"
          />
          <kbd className={styles.escHint} onClick={() => setOpen(false)}>Esc</kbd>
        </div>

        <div className={styles.results} ref={resultsRef}>
          {loading && <div className={styles.stateBox}>正在加载搜索索引…</div>}
          {loadErr && (
            <div className={styles.stateBox}>
              索引加载失败，请稍后重试。
              <button className={styles.retryBtn} onClick={() => { setLoadErr(false); loadIndex(); }}>重新加载</button>
            </div>
          )}

          {!loading && !query.trim() && (
            <div className={styles.emptyBox}>
              <div className={styles.hintTitle}>试试搜索这些关键词：</div>
              <div className={styles.tags}>
                {HOT_WORDS.map((w) => (
                  <button key={w} type="button" className={styles.tagBtn} onClick={() => setQuery(w)}>{w}</button>
                ))}
              </div>
              <div className={styles.tips}>
                支持全站 61 款型号文档与教程正文、参数、命令搜索；多个关键词用空格分隔（需同时包含）。也可直接按 <kbd>/</kbd> 唤起搜索。
              </div>
            </div>
          )}

          {!loading && query.trim() && items && results.length === 0 && (
            <div className={styles.stateBox}>没有找到包含「{query}」的文档内容，换个关键词试试。</div>
          )}

          {!loading && results.length > 0 && (
            <>
              <div className={styles.countBar}>找到 {results.length} 条匹配结果{results.length === 25 ? '（仅显示前 25 条）' : ''}</div>
              {results.map((r, idx) => (
                <Link
                  key={r.entry.u}
                  to={r.entry.u}
                  className={`${styles.resultItem} ${idx === activeIdx ? styles.activeItem : ''}`}
                  onClick={() => setOpen(false)}
                  onMouseEnter={() => setActiveIdx(idx)}
                >
                  <div className={styles.itemHead}>
                    <span className={styles.itemTitle}>{buildHighlightNodes(r.entry.t, tokens, `t${idx}`)}</span>
                    <span className={styles.itemCrumb}>{getBreadcrumb(r.entry.u)}</span>
                  </div>
                  <div className={styles.itemSnippet}>{buildHighlightNodes(r.snippet, tokens, `s${idx}`)}</div>
                </Link>
              ))}
            </>
          )}
        </div>

        <div className={styles.footerBar}>
          <span><kbd>↑</kbd> <kbd>↓</kbd> 选择</span>
          <span><kbd>Enter</kbd> 打开</span>
          <span><kbd>Esc</kbd> 关闭</span>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        className={`site-search-trigger ${styles.triggerBtn}`}
        onClick={openModal}
        title="搜索文档内容 (Ctrl+K)"
        aria-label="搜索文档内容"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span className={styles.triggerText}>搜索</span>
        <kbd className={styles.triggerKbd}>Ctrl K</kbd>
      </button>
      {mounted && modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
}
