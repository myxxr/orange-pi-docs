import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const FEATURES = [
  {
    title: '快速入门',
    description: '从开箱清点到系统点亮,一步步完成开发板的首次配置。',
    link: '/docs/getting-started/unboxing',
    btn: '开始上手',
  },
  {
    title: '外设与扩展',
    description: '40Pin 排针的 GPIO、I2C、SPI、UART、PWM、ADC 实操示例。',
    link: '/docs/peripherals/gpio',
    btn: '查看外设',
  },
  {
    title: '系统开发',
    description: '交叉编译环境、内核与 U-Boot 编译、设备树修改与驱动开发。',
    link: '/docs/development/setup',
    btn: '进入开发',
  },
];

const FeatureCard = ({title, description, link, btn}: (typeof FEATURES)[number]) => (
  <div className={clsx('col col--4')}>
    <div className="text--center padding-horiz--md">
      <Heading as="h3">{title}</Heading>
      <p>{description}</p>
      <Link className="button button--secondary button--lg" to={link}>
        {btn}
      </Link>
    </div>
  </div>
);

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
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`首页`}
      description="香橙派开发板使用与开发文档,涵盖系统安装、外设开发与内核驱动。">
      <HomepageHeader />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              {FEATURES.map((props) => (
                <FeatureCard key={props.title} {...props} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}