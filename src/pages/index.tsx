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
  },
  {
    title: '硬件参考',
    description: '开发板概览、规格参数、40Pin 引脚与板载接口说明。',
    link: '/docs/hardware/overview',
    btn: '查看硬件',
  },
  {
    title: '社区与创客群',
    description: '参与文档贡献、提交问题反馈,或加入创客群一起交流。',
    link: '/docs/community/maker-group',
    btn: '加入社区',
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/getting-started/unboxing">
            快速开始 →
          </Link>
          <Link className="button button--secondary button--outline button--lg" to="/docs/">
            浏览全部文档
          </Link>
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
          <div className={styles.productCard}>
            <img
              className={styles.productImage}
              src={`${baseUrl}${product.image.replace(/^\//, '')}`}
              alt={`${product.name} 开发板`}
              loading="lazy"
            />
            {product.status !== 'ready' && (
              <div className={styles.cardTop}>
                <span className={styles.badgeWip}>待完善</span>
              </div>
            )}
            <Heading as="h3" className={styles.productName}>
              {product.name}
            </Heading>
            <p className={styles.productSummary}>{product.summary}</p>
            <div className={styles.cardActions}>
              <Link
                className={clsx(
                  'button button--sm',
                  product.status === 'ready'
                    ? 'button--primary'
                    : 'button--secondary',
                )}
                to={product.to}>
                {product.status === 'ready' ? '查看文档' : '查看框架页'}
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="首页"
      description="香橙派(Orange Pi)开发板使用与开发文档,覆盖多款型号,从开箱上手到硬件参考。">
      <HomepageHeader />
      <main>
        {PRODUCT_GROUPS.map((group) => (
          <section key={group.label} className={styles.productSection}>
            <div className="container">
              <div className={styles.sectionHeader}>
                <Heading as="h2">{group.label}</Heading>
                <p className={styles.sectionDesc}>{group.description}</p>
              </div>
              {group.children && group.children.length > 0 ? (
                group.children.map((child) => (
                  <div key={child.label} className={styles.subSection}>
                    <div className={styles.subHeader}>
                      <Heading as="h3">{child.label}</Heading>
                      <p className={styles.sectionDesc}>{child.description}</p>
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
              <Heading as="h2">快速入口</Heading>
              <p className={styles.sectionDesc}>通用文档与社区入口,与具体型号无关。</p>
            </div>
            <div className="row">
              {QUICK_LINKS.map((item) => (
                <div key={item.title} className="col col--4">
                  <div className={clsx(styles.quickCard, 'text--center')}>
                    <Heading as="h3">{item.title}</Heading>
                    <p className={styles.productSummary}>{item.description}</p>
                    <div className={styles.cardActions}>
                      <Link
                        className="button button--secondary button--sm"
                        to={item.link}>
                        {item.btn}
                      </Link>
                    </div>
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
