'use client';

import React from 'react';
import styles from './StayConnected.module.css';

export const OFFICIAL_SOCIAL_LINKS = {
  youtube: 'https://www.youtube.com/channel/UCmXu9Glt4vuKwfQrhU6Hi1Q',
  facebookPage: 'https://www.facebook.com/vedantamission/',
  instagram: 'https://www.instagram.com/vedanta.ashram',
  x: 'https://x.com/vmission',
  facebookGroup: 'https://www.facebook.com/groups/vedanta.dharma.shastra/',
} as const;

export default function StayConnected() {
  return (
    <section className={styles.section} aria-label="Stay Connected and Join Our Community">
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.intro}>
            <span className={styles.eyebrow}>Stay Connected</span>
            <h2 className={styles.heading}>
              Follow the Mission <em>&amp; Study Online</em>
            </h2>
            <p className={styles.lead}>
              Receive regular Vedanta discourses, camp announcements, and Ashram reflections through Vedanta Mission&rsquo;s official channels.
            </p>
          </div>

          <div className={styles.grid}>
            {/* Featured YouTube Teaching Channel */}
            <a
              href={OFFICIAL_SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.youtubeCard}
              aria-label="YouTube — Vedanta Mission Official Discourses Channel (opens in new tab)"
            >
              <div className={styles.cardHeader}>
                <span className={styles.iconBoxFeatured} aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </span>
                <span className={styles.channelBadge}>Primary Video Archive</span>
              </div>
              <h3 className={styles.cardTitle}>YouTube Discourses</h3>
              <p className={styles.cardText}>
                Watch complete Bhagavad Gita, Upanishad, and Prakarana Grantha pravachan series from Vedanta Ashram.
              </p>
              <span className={styles.cardAction}>
                Visit YouTube Channel <span aria-hidden="true">↗</span>
              </span>
            </a>

            {/* Official Social Channels */}
            <div className={styles.channelsCol}>
              <a
                href={OFFICIAL_SOCIAL_LINKS.facebookPage}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelLink}
                aria-label="Facebook Official Page — Vedanta Mission (opens in new tab)"
              >
                <span className={styles.iconBox} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </span>
                <span className={styles.channelInfo}>
                  <strong>Facebook Official Page</strong>
                  <span>Mission news, camp notices &amp; announcements</span>
                </span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </a>

              <a
                href={OFFICIAL_SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelLink}
                aria-label="Instagram — @vedanta.ashram (opens in new tab)"
              >
                <span className={styles.iconBox} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </span>
                <span className={styles.channelInfo}>
                  <strong>Instagram · @vedanta.ashram</strong>
                  <span>Daily Ashram glimpses &amp; visual quotes</span>
                </span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </a>

              <a
                href={OFFICIAL_SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelLink}
                aria-label="X (formerly Twitter) — @vmission (opens in new tab)"
              >
                <span className={styles.iconBox} aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </span>
                <span className={styles.channelInfo}>
                  <strong>X · @vmission</strong>
                  <span>Reflections, quotes &amp; schedule updates</span>
                </span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </a>
            </div>

            {/* Distinct Facebook Group Community Callout */}
            <div className={styles.communityCard}>
              <span className={styles.communityEyebrow}>Satsang &amp; Discussion Group</span>
              <h3 className={styles.communityTitle}>Join Our Community</h3>
              <p className={styles.communityText}>
                Connect with fellow seekers in the <strong>Vedanta Dharma Shastra</strong> Facebook Group for scriptural Q&amp;A and shared study—separate from our official announcements Page.
              </p>
              <a
                href={OFFICIAL_SOCIAL_LINKS.facebookGroup}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.communityBtn}
                aria-label="Join Our Community on Facebook Group — Vedanta Dharma Shastra (opens in new tab)"
              >
                Join Facebook Group <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
