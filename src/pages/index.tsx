import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PRODUCT_GROUPS} from '@site/src/data/products';
import type {Product} from '@site/src/data/products';

import styles from './index.module.css';

const QUICK_LINKS = [
  {
    title: '快速入门',
    description: '从开箱清点到系统点亮,一步步完成开发板的首次配置。',
    link: '/docs/getting-started/unboxing',
    btn: '开始上手',
    icon: 'rocket',
  },
  {
    title: '硬件参考',
    description: '开发板概览、规格参数、40Pin 引脚与板载接口说明。',
    link: '/docs/hardware/overview',
    btn: '查看硬件',
    icon: 'chip',
  },
  {
    title: '社区与创客群',
    description: '参与文档贡献、提交问题反馈,或加入创客群一起交流。',
    link: '/docs/community/maker-group',
    btn: '加入社区',
    icon: 'community',
  },
];

function sumGroupProducts(group: (typeof PRODUCT_GROUPS)[number]): number {
  return group.children && group.children.length
    ? group.children.reduce((sum, child) => sum + child.products.length, 0)
    : group.products.length;
}

const TOTAL_PRODUCTS = PRODUCT_GROUPS.reduce(
  (sum, group) => sum + sumGroupProducts(group),
  0,
);

const STATS = [
  {value: String(TOTAL_PRODUCTS), label: '款开发板'},
  {value: '462', label: '篇中文文档'},
  {value: String(PRODUCT_GROUPS.length), label: '大产品分类'},
];

type Chip = {label: string; href: string; count: number};

const SERIES_CHIPS: Chip[] = PRODUCT_GROUPS.flatMap((group, gi) =>
  group.children && group.children.length > 0
    ? group.children.map((child, ci) => ({
        label: child.label,
        href: `#group-${gi}-${ci}`,
        count: child.products.length,
      }))
    : [
        {
          label: group.label,
          href: `#group-${gi}`,
          count: group.products.length,
        },
      ],
);

function QuickIcon({name}: {name: string}) {
  if (name === 'rocket') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    );
  }
  if (name === 'chip') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={clsx('container', styles.heroInner)}>
        <span className={styles.heroBadge}>Orange Pi 开发板文档中心</span>
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>
          {siteConfig.tagline}。从开箱上手、镜像烧录到 GPIO、网络与系统开发,提供 {TOTAL_PRODUCTS} 款型号的结构化中文文档。
        </p>
        <div className={styles.heroButtons}>
          <Link
            className={clsx('button button--lg', styles.btnPrimary)}
            to="/docs/getting-started/unboxing">
            快速开始 →
          </Link>
          <Link
            className={clsx('button button--lg', styles.btnGhost)}
            to="/docs/">
            浏览全部文档
          </Link>
        </div>
        <div className={styles.stats}>
          {STATS.map((item) => (
            <div key={item.label} className={styles.stat}>
              <div className={styles.statValue}>{item.value}</div>
              <div className={styles.statLabel}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

function ProductCards({products}: {products: Product[]}) {
  const baseUrl = useBaseUrl('/');
  return (
    <div className="row">
      {products.map((product) => (
        <div key={product.name} className="col col--4">
          <Link to={product.to} className={styles.productCard}>
            <div className={styles.productMedia}>
              <img
                className={styles.productImage}
                src={`${baseUrl}${product.image.replace(/^\//, '')}`}
                alt={`${product.name} 开发板`}
                loading="lazy"
              />
              {product.status !== 'ready' && (
                <span className={styles.badgeWip}>待完善</span>
              )}
            </div>
            <div className={styles.productBody}>
              <Heading as="h3" className={styles.productName}>
                {product.name}
              </Heading>
              <p className={styles.productSummary}>{product.summary}</p>
              <span className={styles.productMore}>
                查看文档 <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

function groupCount(group: (typeof PRODUCT_GROUPS)[number]): number {
  return group.children && group.children.length > 0
    ? group.children.reduce((sum, child) => sum + child.products.length, 0)
    : group.products.length;
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="首页"
      description={`香橙派(Orange Pi)开发板使用与开发文档,覆盖 ${TOTAL_PRODUCTS} 款型号,从开箱上手到硬件参考。`}>
      <HomepageHeader />
      <div className="container">
        <div className={styles.disclaimer} role="note" aria-label="免责声明">
          <div className={styles.disclaimerIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <div className={styles.disclaimerBody}>
            <strong className={styles.disclaimerTitle}>免责声明</strong>
            <p className={styles.disclaimerText}>
              本站文档<strong>尚未经过人工全面校对</strong>（部分内容由 AI 辅助整理），内容可能存在错误、遗漏或版本差异。涉及供电电压、引脚定义、镜像烧录等操作时，请务必以香橙派官方手册与实物丝印为准；因参考本站内容造成的硬件损坏或数据损失，请自行评估风险。
            </p>
          </div>
          <Link className={styles.disclaimerQq} to="/docs/community/maker-group">
            <span className={styles.disclaimerQqLabel}>问题反馈 QQ 群</span>
            <span className={styles.disclaimerQqNum}>670714485</span>
          </Link>
        </div>
      </div>
      <nav className={styles.chipBar} aria-label="产品系列导航">
        <div className={clsx('container', styles.chipRow)}>
          {SERIES_CHIPS.map((chip) => (
            <a key={chip.href} href={chip.href} className={styles.chip}>
              {chip.label}
              <span className={styles.chipCount}>{chip.count}</span>
            </a>
          ))}
        </div>
      </nav>
      <main>
        {PRODUCT_GROUPS.map((group, gi) => (
          <section
            key={group.label}
            id={`group-${gi}`}
            className={clsx(
              styles.productSection,
              gi % 2 === 1 && styles.productSectionAlt,
            )}>
            <div className="container">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionEyebrow}>
                  系列 {String(gi + 1).padStart(2, '0')} · {groupCount(group)} 款开发板
                </span>
                <Heading as="h2" className={styles.sectionTitle}>
                  {group.label}
                </Heading>
                <p className={styles.sectionDesc}>{group.description}</p>
              </div>
              {group.children && group.children.length > 0 ? (
                group.children.map((child, ci) => (
                  <div
                    key={child.label}
                    id={`group-${gi}-${ci}`}
                    className={styles.subSection}>
                    <div className={styles.subHeader}>
                      <div className={styles.subTitleWrap}>
                        <Heading as="h3" className={styles.subTitle}>
                          {child.label}
                        </Heading>
                        <span className={styles.countPill}>
                          {child.products.length} 款
                        </span>
                      </div>
                      <p className={styles.subDesc}>{child.description}</p>
                    </div>
                    <ProductCards products={child.products} />
                  </div>
                ))
              ) : (
                <ProductCards products={group.products} />
              )}
            </div>
          </section>
        ))}
        <section className={styles.quickSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>通用文档</span>
              <Heading as="h2" className={styles.sectionTitle}>
                快速入口
              </Heading>
              <p className={styles.sectionDesc}>
                通用文档与社区入口,与具体型号无关。
              </p>
            </div>
            <div className="row">
              {QUICK_LINKS.map((item) => (
                <div key={item.title} className="col col--4">
                  <div className={styles.quickCard}>
                    <div className={styles.quickIcon}>
                      <QuickIcon name={item.icon} />
                    </div>
                    <Heading as="h3" className={styles.quickTitle}>
                      {item.title}
                    </Heading>
                    <p className={styles.productSummary}>{item.description}</p>
                    <Link className={styles.quickLink} to={item.link}>
                      {item.btn} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
