import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {PRODUCT_GROUPS} from '@site/src/data/products';
import styles from './styles.module.css';

type ProductMenuProps = {
  /** 只显示某个系列或多个系列(来自 navbar item 的 series 字段);不传则显示全部分组 */
  series?: string | string[];
  /** 按钮显示文字;不传时单个系列直接显示系列名 */
  label?: string;
};

let menuSeq = 0;

/**
 * 导航栏产品菜单：
 * - 面板锚定在按钮正下方，鼠标从按钮下移可直接进入面板
 * - 面板宽度按内容自然撑开（4 列子系列一排显示），超左右边缘时自动水平平移修正
 * - 悬停延迟关闭、Esc 关闭、点击外部关闭、同时只展开一个产品菜单
 */
export default function ProductMenu({series, label}: ProductMenuProps) {
  const [open, setOpen] = useState(false);
  const [shiftX, setShiftX] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuIdRef = useRef<number>(++menuSeq);

  const matchedGroups = series
    ? PRODUCT_GROUPS.filter((group) =>
        Array.isArray(series) ? series.includes(group.label) : group.label === series,
      )
    : PRODUCT_GROUPS;
  const columns = matchedGroups.flatMap((group) =>
    group.children && group.children.length ? group.children : [group],
  );
  const isNested = matchedGroups.some((group) => group.children && group.children.length);
  const isSingle = typeof series === 'string';
  const compact = isSingle && !isNested;

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    setOpen(true);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('opi-pmenu-open', {detail: menuIdRef.current}));
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  };

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleOtherOpen(event: Event) {
      const detail = (event as CustomEvent).detail;
      if (detail !== menuIdRef.current) {
        clearCloseTimer();
        setOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('opi-pmenu-open', handleOtherOpen);
    return () => {
      clearCloseTimer();
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('opi-pmenu-open', handleOtherOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      setShiftX(0);
      return;
    }
    const raf = requestAnimationFrame(() => {
      const el = panelRef.current;
      if (!el || window.innerWidth <= 996) return;
      const vw = window.innerWidth;
      const rect = el.getBoundingClientRect();
      let correction = 0;
      if (rect.right > vw - 12) correction = vw - 12 - rect.right;
      if (rect.left + correction < 12) correction = 12 - rect.left;
      setShiftX(Math.round(correction));
    });
    return () => cancelAnimationFrame(raf);
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}>
      <button
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerOpen : ''}`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openMenu())}>
        {label ?? (typeof series === 'string' ? series : '产品')}
        <span className={styles.caret} aria-hidden="true">
          ▾
        </span>
      </button>
      {open && (
        <div
          ref={panelRef}
          className={clsx(styles.panel, compact ? styles.panelCompact : styles.panelMega)}
          style={shiftX ? {transform: `translateX(${shiftX}px)`} : undefined}
          role="menu">
          <div className={clsx(styles.panelInner, compact && styles.panelSingle)}>
            <div className={compact ? styles.listWrap : styles.columnsRow}>
              {columns.map((column) => (
                <div key={column.label} className={styles.column}>
                  {!compact && (
                    <div className={styles.groupHead}>
                      <div className={styles.groupLabel}>{column.label}</div>
                      <div className={styles.groupDesc}>{column.description}</div>
                    </div>
                  )}
                  <ul className={styles.list}>
                    {column.products.map((product) => (
                      <li key={product.name}>
                        <Link
                          className={styles.item}
                          to={product.to}
                          onClick={() => setOpen(false)}>
                          <span className={styles.itemName}>{product.name}</span>
                          {product.status !== 'ready' && (
                            <span className={styles.badgeWip}>待完善</span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {!compact && (
              <div className={styles.panelFooter}>
                <span className={styles.footerHint}>更多资源</span>
                <div className={styles.footerLinks}>
                  <Link to="/docs/community/maker-group" onClick={() => setOpen(false)} className={styles.footerLink}>
                    创客交流群
                  </Link>
                  <Link to="/docs/about" onClick={() => setOpen(false)} className={styles.footerLink}>
                    关于本站
                  </Link>
                  <a
                    href="http://www.orangepi.cn/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.footerLink}>
                    香橙派官网 ↗
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
