import React, {useEffect, useMemo, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import {PRODUCT_GROUPS} from '@site/src/data/products';
import type {Product, ProductGroup} from '@site/src/data/products';

import styles from './index.module.css';

const DOC_COUNT = 462;

function flatProducts(group: ProductGroup): Product[] {
  return group.children && group.children.length
    ? group.children.flatMap((child) => child.products)
    : group.products;
}

const TOTAL_PRODUCTS = PRODUCT_GROUPS.reduce(
  (sum, g) => sum + flatProducts(g).length,
  0,
);

const STEPS = [
  {
    no: '01',
    title: '开箱与配件',
    desc: '核对电源规格与配件清单，安全上电。',
    to: '/docs/getting-started/unboxing',
    icon: 'box',
  },
  {
    no: '02',
    title: '烧录系统镜像',
    desc: 'TF 卡、eMMC 或 SSD 写入对应镜像。',
    to: '/docs/getting-started/flash-image',
    icon: 'disk',
  },
  {
    no: '03',
    title: '首次启动登录',
    desc: '默认账号、串口调试与首次密码修改。',
    to: '/docs/getting-started/first-boot',
    icon: 'power',
  },
  {
    no: '04',
    title: '网络与配置',
    desc: '有线、Wi-Fi 连接与静态 IP 设置。',
    to: '/docs/getting-started/network',
    icon: 'net',
  },
];

const QUICK_REFS = [
  {label: '各型号规格参数对照', to: '/docs/hardware/specifications'},
  {label: '40Pin 引脚与 GPIO 说明', to: '/docs/hardware/gpio-pinout'},
  {label: '常用 Linux 命令速查', to: '/docs/reference/commands'},
  {label: '官方镜像与资料下载入口', to: '/docs/reference/downloads'},
];

function StepIcon({name}: {name: string}) {
  if (name === 'box') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
      </svg>
    );
  }
  if (name === 'disk') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      </svg>
    );
  }
  if (name === 'power') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="2" />
      <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
    </svg>
  );
}

function ProductCard({product, groupLabel}: {product: Product; groupLabel?: string}) {
  const baseUrl = useBaseUrl('/');
  return (
    <div className={styles.card}>
      <Link to={product.to} className={styles.cardMain}>
        <div className={styles.cardMedia}>
          <img
            src={`${baseUrl}${product.image.replace(/^\//, '')}`}
            alt={product.name}
            loading="lazy"
            className={styles.cardImg}
          />
          {groupLabel && <span className={styles.cardBadge}>{groupLabel}</span>}
        </div>
        <div className={styles.cardBody}>
          <h3 className={styles.cardTitle}>{product.name}</h3>
          <p className={styles.cardSummary}>{product.summary}</p>
        </div>
      </Link>
      <div className={styles.cardFoot}>
        <Link to={product.to} className={styles.cardDocLink}>
          查看文档 <span className={styles.cardArrow} aria-hidden="true">→</span>
        </Link>
        <div className={styles.cardExtLinks}>
          <a
            href={product.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cardExtBtn}
            title={`${product.name} 官网页面（新窗口打开）`}>
            官网 ↗
          </a>
          <a
            href={product.wikiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cardExtBtn}
            title={`${product.name} 官方 Wiki（新窗口打开）`}>
            Wiki ↗
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Home(): ReactNode {
  const baseUrl = useBaseUrl('/');
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const [activeSub, setActiveSub] = useState('ALL');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        setQuery('');
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const group = PRODUCT_GROUPS[activeGroupIdx];

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return PRODUCT_GROUPS.flatMap((g) =>
      flatProducts(g)
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.summary.toLowerCase().includes(q) ||
            g.label.toLowerCase().includes(q),
        )
        .map((p) => ({product: p, groupLabel: g.label})),
    );
  }, [query]);

  const heroBoards = useMemo(() => {
    const pick = (slugPart: string) => {
      for (const g of PRODUCT_GROUPS) {
        const found = flatProducts(g).find((p) => p.to.includes(`/${slugPart}/`));
        if (found) return found;
      }
      return undefined;
    };
    return [
      pick('orangepi-6'),
      pick('orangepi-5-plus'),
      pick('zero-4'),
    ].filter(Boolean) as Product[];
  }, []);

  const scrollToProducts = () => {
    sectionRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <Layout
      title="首页"
      description={`香橙派(Orange Pi)开发板使用与开发文档,覆盖 ${TOTAL_PRODUCTS} 款型号,从开箱上手到硬件参考。`}>
      <div className={styles.page}>
        {/* ---------- 品牌 Hero ---------- */}
        <section className={styles.hero}>
          <div className={styles.heroBlobOne} aria-hidden="true" />
          <div className={styles.heroBlobTwo} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div className={styles.heroText}>
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowDot} />
                Orange Pi Docs · 开发者文档中心
              </div>
              <h1 className={styles.title}>
                让每一块香橙派，<br />
                <span className={styles.titleAccent}>都能轻松点亮。</span>
              </h1>
              <p className={styles.lead}>
                覆盖 {TOTAL_PRODUCTS} 款开发板与算力产品、{DOC_COUNT} 篇中文文档。从首次烧录、串口调试到 GPIO、网络与 AI 部署，按需查阅。
              </p>

              <div className={styles.searchPill}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    const v = e.target.value;
                    setQuery(v);
                    if (v.trim()) scrollToProducts();
                  }}
                  placeholder="搜索型号或芯片，如 Zero 4、CM5、RK3588、昇腾…"
                  aria-label="搜索开发板型号"
                />
                {query ? (
                  <button type="button" className={styles.clearBtn} onClick={() => { setQuery(''); inputRef.current?.focus(); }}>
                    清空
                  </button>
                ) : (
                  <kbd className={styles.kbd}>Ctrl K</kbd>
                )}
              </div>

              <div className={styles.heroActions}>
                <Link to="/docs/getting-started/unboxing" className={styles.btnPrimary}>
                  新手快速开始
                  <span aria-hidden="true">→</span>
                </Link>
                <Link to="/docs/" className={styles.btnLink}>
                  浏览文档总目录
                </Link>
              </div>
            </div>

            <div className={styles.heroArt} aria-label="产品展示">
              <div className={styles.ring} aria-hidden="true" />
              {heroBoards.map((b, i) => (
                <Link
                  key={b.name}
                  to={b.to}
                  className={clsx(styles.floatCard, i === 0 && styles.floatMain, i === 1 && styles.floatTop, i === 2 && styles.floatBottom)}>
                  <div className={styles.floatName}>{b.name}</div>
                  <img src={`${baseUrl}${b.image.replace(/^\//, '')}`} alt={b.name} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 醒目的免责声明 ---------- */}
        <div className={styles.disclaimer} role="note" aria-label="免责声明">
          <span className={styles.disclaimerTag}>免责声明</span>
          <p className={styles.disclaimerText}>
            本站文档<strong>尚未经过人工全面校对</strong>（部分由 AI 辅助整理），内容可能有误或存在版本差异；供电、引脚与烧录操作请以官方手册和实物丝印为准。
          </p>
          <Link to="/docs/community/maker-group" className={styles.disclaimerQq}>
            QQ 群 <b>670714485</b>
          </Link>
        </div>

        {/* ---------- 快速上手指南 4 步 ---------- */}
        <section className={styles.stepsSection} aria-label="快速上手流程">
          <div className={styles.steps}>
            {STEPS.map((s) => (
              <Link key={s.no} to={s.to} className={styles.stepCard}>
                <div className={styles.stepIconWrap}>
                  <StepIcon name={s.icon} />
                </div>
                <div className={styles.stepBody}>
                  <div className={styles.stepMeta}>STEP {s.no}</div>
                  <div className={styles.stepTitle}>{s.title}</div>
                  <div className={styles.stepDesc}>{s.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ---------- 产品文档探索区 ---------- */}
        <section className={styles.exploreSection} ref={sectionRef} id="products">
          <div className={styles.sectionHead}>
            <div>
              <div className={styles.sectionEyebrow}>PRODUCT DOCUMENTATION</div>
              <h2 className={styles.sectionTitle}>选择你的开发板</h2>
            </div>
            <div className={styles.sectionMeta}>
              已收录 <strong>{TOTAL_PRODUCTS}</strong> 款型号 · <strong>{DOC_COUNT}</strong> 篇文档
            </div>
          </div>

          <div className={styles.filters}>
            <div className={styles.filterPills} role="tablist" aria-label="系列筛选">
              {PRODUCT_GROUPS.map((g, i) => (
                <button
                  key={g.label}
                  type="button"
                  role="tab"
                  aria-selected={activeGroupIdx === i && !query}
                  className={clsx(styles.pill, activeGroupIdx === i && !query && styles.pillActive)}
                  onClick={() => {
                    setActiveGroupIdx(i);
                    setActiveSub('ALL');
                    setQuery('');
                  }}>
                  {g.label}
                  <span className={styles.pillCount}>{flatProducts(g).length}</span>
                </button>
              ))}
            </div>

            {group.children && group.children.length > 0 && !query && (
              <div className={styles.subPills}>
                <button
                  type="button"
                  className={clsx(styles.subPill, activeSub === 'ALL' && styles.subPillActive)}
                  onClick={() => setActiveSub('ALL')}>
                  全部子系列
                </button>
                {group.children.map((child) => (
                  <button
                    key={child.label}
                    type="button"
                    className={clsx(styles.subPill, activeSub === child.label && styles.subPillActive)}
                    onClick={() => setActiveSub(child.label)}>
                    {child.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {searchResults ? (
            <div>
              <div className={styles.resultBanner}>
                <span>正在搜索「<b>{query.trim()}</b>」，共找到 <b>{searchResults.length}</b> 款匹配产品</span>
                <button type="button" onClick={() => setQuery('')}>退出搜索</button>
              </div>
              {searchResults.length ? (
                <div className={styles.grid}>
                  {searchResults.map(({product, groupLabel}) => (
                    <ProductCard key={product.name} product={product} groupLabel={groupLabel} />
                  ))}
                </div>
              ) : (
                <div className={styles.emptyBox}>
                  没有找到相关型号。可尝试 SoC 型号（RK3588、H618）、系列名（Zero、CM）或点击「退出搜索」浏览全部。
                </div>
              )}
            </div>
          ) : activeSub !== 'ALL' && group.children ? (
            (() => {
              const child = group.children.find((c) => c.label === activeSub)!;
              return (
                <div>
                  <p className={styles.groupHint}>{child.description}</p>
                  <div className={styles.grid}>
                    {child.products.map((p) => (
                      <ProductCard key={p.name} product={p} />
                    ))}
                  </div>
                </div>
              );
            })()
          ) : group.children && group.children.length > 0 ? (
            <div>
              {group.children.map((child) => (
                <div key={child.label} className={styles.subBlock}>
                  <div className={styles.subBlockHead}>
                    <h3>{child.label}</h3>
                    <span>{child.description}</span>
                  </div>
                  <div className={styles.grid}>
                    {child.products.map((p) => (
                      <ProductCard key={p.name} product={p} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <p className={styles.groupHint}>{group.description}</p>
              <div className={styles.grid}>
                {group.products.map((p) => (
                  <ProductCard key={p.name} product={p} />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ---------- 底部支持双卡 ---------- */}
        <section className={styles.supportGrid}>
          <div className={styles.supportDark}>
            <div className={styles.supportDarkTag}>COMMUNITY SUPPORT</div>
            <h3>文档有误？来找我们反馈</h3>
            <p>
              如果引脚定义、烧录步骤或参数说明有错漏，欢迎加入问题反馈 QQ 群，帮助我们尽快修正。
            </p>
            <div className={styles.qqRow}>
              <div>
                <div className={styles.qqLabel}>问题反馈 QQ 群</div>
                <div className={styles.qqNumber}>670714485</div>
              </div>
              <Link to="/docs/community/report-issue" className={styles.qqBtn}>
                反馈模板 →
              </Link>
            </div>
          </div>

          <div className={styles.supportLight}>
            <div className={styles.supportLightTag}>FREQUENTLY VISITED</div>
            <h3>常用参考速查</h3>
            <ul className={styles.refList}>
              {QUICK_REFS.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className={styles.refLink}>
                    <span>{r.label}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </Layout>
  );
}
