'use client';

import React, { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import styles from './PageTransition.module.css';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [navState, setNavState] = useState<'idle' | 'active' | 'completing'>('idle');
  const [key, setKey] = useState(pathname);
  const prevPathRef = useRef(pathname);

  // Instant tactile feedback on clicking internal navigation links
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      // Find closest anchor tag
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      // Skip external links, hashes, mailto, tel, downloads, or blank targets
      if (
        !href ||
        href.startsWith('http') ||
        href.startsWith('//') ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        anchor.getAttribute('target') === '_blank' ||
        anchor.hasAttribute('download')
      ) {
        return;
      }

      // If clicking current route exactly, do not trigger transition
      if (href === pathname || href === `${pathname}/`) {
        return;
      }

      // Check if user prefers reduced motion
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      // Start instant tactile hairline indicator (0ms delay)
      setNavState('active');
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, [pathname]);

  // When pathname changes, complete transition and reveal destination
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;

      // Reset scroll position to top on route change
      if (typeof window !== 'undefined' && (window as unknown as { lenisInstance?: { scrollTo: (target: number, opts?: { immediate: boolean }) => void } }).lenisInstance) {
        (window as unknown as { lenisInstance: { scrollTo: (target: number, opts?: { immediate: boolean }) => void } }).lenisInstance.scrollTo(0, { immediate: true });
      } else if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }

      setKey(pathname);
      setNavState('completing');

      const timer = setTimeout(() => {
        setNavState('idle');
      }, 250);

      return () => clearTimeout(timer);
    }
  }, [pathname]);

  const hairlineClass =
    navState === 'active'
      ? styles.hairlineActive
      : navState === 'completing'
      ? styles.hairlineCompleting
      : styles.hairlineDone;

  return (
    <>
      {/* Top Editorial Hairline Indicator */}
      <div className={styles.hairlineTrack} aria-hidden="true">
        <div className={`${styles.hairlineProgress} ${hairlineClass}`} />
      </div>

      {/* Main Content Area with Restrained Editorial Reveal */}
      <div key={key} className={`${styles.pageWrapper} ${styles.editorialEntering}`}>
        {children}
      </div>
    </>
  );
}
