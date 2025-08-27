import React, { JSX } from 'react';
import Layout from '@theme/Layout';
import styles from './styles.module.css';

const products = [
  {
    title: 'Neighborhood App',
    description: 'Visitor & resident management for buildings, IT parks, and gated communities. Includes bill payments & maintenance tracking.',
  },
  {
    title: 'Delivery Management System',
    description: 'Optimize and track deliveries across multiple locations with real-time status updates.',
  },
  {
    title: 'SaaS Product Suite',
    description: 'Custom SaaS products tailored for enterprise client needs, scalable and secure.',
  },
];

export default function Home(): JSX.Element {
  return (
    <Layout title="InnovativeLabs Pvt Ltd - Digital Solutions for Communities" description="InnovativeLabs Pvt Ltd offers industry-leading apps and SaaS products for visitor management, delivery, and billing solutions.">
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>InnovativeLabs Pvt Ltd</h1>
          <p className={styles.heroSubtitle}>Cutting-edge digital solutions for visitor management, delivery, and SaaS products.</p>
        </div>
      </header>

      <main className={styles.mainContainer}>
        <section>
          <h2>Our Products</h2>
          <div className={styles.productsGrid}>
            {products.map(({ title, description }) => (
              <div key={title} className={styles.productCard}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.companyInfo}>
          <h2>About InnovativeLabs</h2>
          <p>InnovativeLabs Pvt Ltd specializes in developing apps and SaaS products tailored to modern communities and enterprises. From visitor entry management to delivery logistics and billing systems, we deliver trusted, secure, and scalable digital solutions.</p>
        </section>
      </main>
    </Layout>
  );
}
