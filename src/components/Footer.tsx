'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from './BrandLogo';
import styles from './Footer.module.css';

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  // Hide public footer in /admin routes
  if (pathname?.startsWith('/admin')) return null;

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.grid}>
          
          {/* Column 1: Brand & Sacred Mission */}
          <div className={styles.brandCol}>
            <Link href="/" aria-label="Vedanta Mission Home" className={styles.footerLogo}>
              <BrandLogo variant="footer" size="md" />
            </Link>
            
            <p className={styles.missionText}>
              &ldquo;Spreading &lsquo;Love &amp; Light&rsquo; by revealing the basic oneness of all.&rdquo;
            </p>

            <address className={styles.addressBlock}>
              <strong>Vedanta Ashram</strong><br />
              2948, Sector-E, Sudama Nagar<br />
              Inside Shankaracharya Gate<br />
              Indore – 452009, M.P., India
            </address>

            <div className={styles.contactList}>
              <a href="tel:+917000361938" className={styles.contactItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                +91 7000361938
              </a>
              <a href="mailto:vmission@gmail.com" className={styles.contactItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                vmission@gmail.com
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className={styles.navCol}>
            <h3 className={styles.colHeading}>Navigate</h3>
            <nav aria-label="Footer primary navigation">
              <ul className={styles.navList}>
                {[
                  { href: '/ashram', label: 'Ashram' },
                  { href: '/teachings', label: 'Teachings' },
                  { href: '/publications', label: 'Publications' },
                  { href: '/courses', label: 'Courses' },
                  { href: '/events', label: 'Programs' },
                  { href: '/about', label: 'About' },
                  { href: '/blog', label: 'Blog' },
                  { href: '/contact', label: 'Contact' },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.navLink}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Registered Charitable Trusts */}
          <div className={styles.trustCol}>
            <h3 className={styles.colHeading}>Governing Trusts</h3>
            
            <div className={styles.trustItem}>
              <h4 className={styles.trustName}>Vedanta Parmarthic Sewa Trust</h4>
              <p className={styles.trustDetail}>
                Registered Public Charitable Trust<br />
                Indore, Madhya Pradesh
              </p>
              <div className={styles.taxPill}>
                <span>✓ 80-G Tax Exemption Available</span>
              </div>
            </div>

            <div className={styles.trustItem}>
              <h4 className={styles.trustName}>Ishwara Charitable Trust</h4>
              <p className={styles.trustDetail}>
                Registered Public Charitable Trust<br />
                Mumbai, Maharashtra
              </p>
            </div>

            <div className={styles.trustItem}>
              <h4 className={styles.trustName}>Ancient Indian Culture Trust</h4>
              <p className={styles.trustDetail}>
                Registered Public Cultural Trust<br />
                Mumbai, Maharashtra
              </p>
            </div>
          </div>

          {/* Column 4: Publications & Direct Ashram WhatsApp */}
          <div className={styles.actionCol}>
            <h3 className={styles.colHeading}>Connect &amp; Support</h3>
            
            <Link href="/donate" className={styles.btnFooterDonate}>
              Make a Donation&nbsp;→
            </Link>

            <a
              href="https://wa.me/919826959480"
              className={styles.btnFooterWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp the Ashram
            </a>

            <div className={styles.pubFeatureBox}>
              <div className={styles.pubFeatureTitle}>Monthly Publications</div>
              <Link href="/publications" className={styles.pubFeatureLink}>
                Vedanta Sandesh (English / Hindi) →
              </Link>
              <Link href="/publications" className={styles.pubFeatureLink}>
                Vedanta Piyush (Hindi / Gujarati) →
              </Link>
            </div>

            <div className={styles.socialBox}>
              <div className={styles.pubFeatureTitle}>Follow &amp; Community</div>
              <div className={styles.socialIconsRow}>
                <a
                  href="https://www.youtube.com/channel/UCmXu9Glt4vuKwfQrhU6Hi1Q"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconBtn}
                  aria-label="YouTube — Vedanta Mission Discourses"
                  title="YouTube — Vedanta Mission"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/vedantamission/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconBtn}
                  aria-label="Facebook Official Page — Vedanta Mission"
                  title="Facebook Official Page"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/vedanta.ashram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconBtn}
                  aria-label="Instagram — @vedanta.ashram"
                  title="Instagram (@vedanta.ashram)"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://x.com/vmission"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconBtn}
                  aria-label="X — @vmission"
                  title="X (@vmission)"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/groups/vedanta.dharma.shastra/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconBtn}
                  aria-label="Facebook Community Group — Vedanta Dharma Shastra"
                  title="Facebook Community Group (Vedanta Dharma Shastra)"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; 1992 &ndash; {year} Vedanta Mission &amp; Vedanta Ashram, Indore. All spiritual discourses and texts shared for self-inquiry (Atma-Vichara).
          </p>
          <div className={styles.legalLinks}>
            <Link href="/about#trusts" className={styles.legalLink}>Trust Status</Link>
            <span className={styles.legalSep}>·</span>
            <Link href="/donate" className={styles.legalLink}>Tax Exemption 80-G</Link>
            <span className={styles.legalSep}>·</span>
            <Link href="/contact" className={styles.legalLink}>Ashram Pilgrimage</Link>
            <span className={styles.legalSep}>·</span>
            <Link href="/admin/login" className={styles.legalLink} title="Vedanta Mission Staff & Operations Console">Staff Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
