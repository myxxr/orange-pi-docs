import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import {PRODUCT_GROUPS} from '@site/src/data/products';
import styles from './styles.module.css';

type ProductMenuProps = {
  /** 只显示某个系列或多个系列(来自 navbar item 的 series 字段);不传则显示全部分组 */
  series?: string | string[];
  /** 按钮显示文字;不传时单个系列直接显示系列名 */
  label?: string;
};

/**
 * 导航栏产品菜单：顶栏按系列铺开（数字系列 / Zero 系列 / 更多系列），
 * 每个系列悬停或点击展开自己的产品列表；点击外部 / Esc 关闭。
 */
export default function ProductMenu({series, label}: ProductMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const matchedGroups = series
    ? PRODUCT_GROUPS.filter((group) =>
        Array.isArray(series) ? series.includes(group.label) : group.label === series,
      )
    : PRODUCT_GROUPS;
  // 有子系列时展开为多栏(如数字系列下的 Orange Pi 5 / 4 / 3 系列)
  const columns = matchedGroups.flatMap((group) =>
    group.children && group.children.length ? group.children : [group],
  );
  const isNested = matchedGroups.some((group) => group.children && group.children.length);
  const isSingle = typeof series === 'string';
  const compact = isSingle && !isNested;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerOpen : ''}`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}>
        {label ?? (typeof series === 'string' ? series : '产品')}
        <span className={styles.caret} aria-hidden="true">
          ▾
        </span>
      </button>
      {open && (
        <div className={styles.panel} role="menu">
          <div className={compact ? `${styles.panelInner} ${styles.panelSingle}` : styles.panelInner}>
            {columns.map((column) => (
              <div key={column.label} className={styles.column}>
                {!compact && (
                  <>
                    <div className={styles.groupLabel}>{column.label}</div>
                    <div className={styles.groupDesc}>{column.description}</div>
                  </>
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
            {!compact && (
              <div className={`${styles.column} ${styles.moreColumn}`}>
                <div className={styles.groupLabel}>更多</div>
                <ul className={styles.list}>
                  <li>
                    <Link
                      className={styles.item}
                      to="/docs/community/maker-group"
                      onClick={() => setOpen(false)}>
                      <span className={styles.itemName}>创客群</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={styles.item}
                      to="/docs/about"
                      onClick={() => setOpen(false)}>
                      <span className={styles.itemName}>关于本站</span>
                    </Link>
                  </li>
                  <li>
                    <a
                      className={styles.item}
                      href="http://www.orangepi.cn/"
                      target="_blank"
                      rel="noopener noreferrer">
                      <span className={styles.itemName}>香橙派官网 ↗</span>
                    </a>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
