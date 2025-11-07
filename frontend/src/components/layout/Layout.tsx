import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingWhatsapp } from './FloatingWhatsapp';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
  withWhitespace?: boolean;
}

export function Layout({ children, withWhitespace = true }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <div className={withWhitespace ? styles.pageContainer : ''}>{children}</div>
      </main>
      <Footer />
      <FloatingWhatsapp />
    </div>
  );
}

