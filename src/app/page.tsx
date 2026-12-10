'use client';

import React, { useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TeachingCard from '@/components/TeachingCard';
import EventCard from '@/components/EventCard';
import Magnetic from '@/components/motion/Magnetic';
import TiltCard from '@/components/motion/TiltCard';
import { useData } from '@/context/DataContext';
import { getAssetPath } from '@/utils/assetPath';
import CinematicEntryOverlay from '@/components/cinematic/CinematicEntryOverlay';
import VedantaTeachingsSlider from '@/components/VedantaTeachingsSlider';
import StayConnected from '@/components/StayConnected';
import { resolvePublicationCover } from '@/lib/media-identity';
import { PUBLICATIONS, getPublicationDateValue } from '@/data/publications';
import styles from './page.module.css';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const MARQUEE = [
  'Atma Bodha',
  'Drig Drushya Viveka',
  'Upanishads',
  'Bhagavad Gita',
  'Brahma Sutras',
  'Tattva Bodha',
  'Vivekachudamani',
];

/** Splits copy into words so each one can be revealed on scroll. */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span key={`${word}-${i}`} className={styles.word} data-word>
          {word}{' '}
        </span>
      ))}
    </>
  );
}

export default function HomePage() {
  const { events, teachings, publications: contextPublications } = useData();
  const rootRef = useRef<HTMLDivElement>(null);

  const upcomingEvents = events.filter((e) => !e.isPast).slice(0, 2);
  const featuredTeachings = teachings.slice(0, 3);

  const allPublications =
    contextPublications && contextPublications.length > 0 ? contextPublications : PUBLICATIONS;

  const latestSandesh = useMemo(() => {
    const verified = allPublications.filter(
      (p) => p.type === 'Vedanta Sandesh' && resolvePublicationCover(p.id, p.type, p.coverImage)
    );
    return (
      verified.sort((a, b) => getPublicationDateValue(b) - getPublicationDateValue(a))[0] ||
      allPublications.find((p) => p.type === 'Vedanta Sandesh')
    );
  }, [allPublications]);

  const latestPiyush = useMemo(() => {
    const verified = allPublications.filter(
      (p) => p.type === 'Vedanta Piyush' && resolvePublicationCover(p.id, p.type, p.coverImage)
    );
    return (
      verified.sort((a, b) => getPublicationDateValue(b) - getPublicationDateValue(a))[0] ||
      allPublications.find((p) => p.type === 'Vedanta Piyush')
    );
  }, [allPublications]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      /* ---------- Image reveals (clip + zoom) ---------- */
      gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(14% 10% 14% 10%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.6,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-zoom] img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.22 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });

      /* ---------- Ashram & Mission Hero-Style Diptych Scroll Reveal + Parallax ---------- */
      const heroSection = root.querySelector<HTMLElement>('[data-hero]');
      if (heroSection) {
        gsap.set('[data-hero-line] > span', { yPercent: 115 });
        gsap.set('[data-hero-fade]', { opacity: 0, y: 26 });

        gsap
          .timeline({
            defaults: { ease: 'expo.out' },
            scrollTrigger: { trigger: heroSection, start: 'top 88%', once: true },
          })
          .fromTo('[data-hero-img]', { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'power3.out' }, 0)
          .to('[data-hero-line] > span', { yPercent: 0, duration: 1.25, stagger: 0.12 }, 0.08)
          .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1.0, stagger: 0.08 }, 0.35);

        gsap.to('[data-hero-img]', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: heroSection, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }

      /* ---------- Founder background parallax ---------- */
      gsap.fromTo(
        '[data-founder-bg]',
        { yPercent: -9 },
        {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: { trigger: '[data-founder]', start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );

      /* ---------- Scroll-linked word reveal & entrance reveals (desktop vs mobile tuning) ---------- */
      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const { isMobile } = context.conditions as { isDesktop: boolean; isMobile: boolean };

          const quote = root.querySelector<HTMLElement>('[data-words]');
          if (quote) {
            gsap.fromTo(
              quote.querySelectorAll('[data-word]'),
              { opacity: 0.14 },
              {
                opacity: 1,
                stagger: 0.12,
                ease: 'none',
                scrollTrigger: {
                  trigger: quote,
                  start: isMobile ? 'top 86%' : 'top 78%',
                  end: isMobile ? 'bottom 68%' : 'bottom 55%',
                  scrub: isMobile ? 0.4 : true,
                },
              }
            );
          }

          gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
            gsap.fromTo(
              el,
              { y: isMobile ? 36 : 70, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: isMobile ? 0.9 : 1.2,
                ease: 'power4.out',
                scrollTrigger: { trigger: el, start: isMobile ? 'top 94%' : 'top 88%', once: true },
              }
            );
          });

          gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
            gsap.fromTo(
              Array.from(group.children),
              { y: isMobile ? 32 : 60, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: isMobile ? 0.85 : 1.1,
                stagger: isMobile ? 0.08 : 0.12,
                ease: 'power4.out',
                scrollTrigger: { trigger: group, start: isMobile ? 'top 92%' : 'top 85%', once: true },
              }
            );
          });
        }
      );

      /* ---------- Rules that draw in ---------- */
      gsap.utils.toArray<HTMLElement>('[data-rule]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });
    }, root);

    // Recalculate trigger positions once fonts, entry overlay, and images have settled.
    let active = true;
    const refresh = () => {
      if (!active) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', refresh);
    window.addEventListener('vm-entry-complete', refresh);
    document.fonts?.ready?.then(refresh);
    const t1 = window.setTimeout(refresh, 400);
    const t2 = window.setTimeout(refresh, 1200);

    return () => {
      active = false;
      window.removeEventListener('load', refresh);
      window.removeEventListener('vm-entry-complete', refresh);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div className={styles.home} ref={rootRef}>
      <CinematicEntryOverlay />

      {/* ==================================================================
          01 — SWAMI ATMANANDA SARASWATI (full-bleed hero, preserved scale)
          ================================================================== */}
      <section id="acharya" className={styles.founder} data-founder>
        <div className={styles.founderMedia}>
          <img
            data-founder-bg
            src={getAssetPath('/images/vmission/acharyas/swami-atmananda-saraswati/founder-portrait.png')}
            alt="Poojya Guruji Swami Atmananda Saraswati in natural Bhagwa robes beside the river"
            className={styles.founderImg}
            loading="eager"
          />
          <div className={styles.founderShade} />
        </div>

        <div className={`container ${styles.founderContainer}`}>
          <div className={styles.founderCol}>
            <span className={styles.eyebrowLight} data-reveal>Founding Acharya</span>
            <h1 className={styles.founderName} data-reveal>
              <span>Swami</span>
              <br />
              <span className={styles.founderNameAccent}>Atmananda</span>
              <br />
              <span>Saraswati</span>
            </h1>
            <div className={styles.honorific} data-reveal>
              <span className={styles.devanagari}>पूज्य गुरुजी</span>
              <span className={styles.honorificSep}>/</span>
              <span>Poojya Guruji</span>
            </div>
            <p className={styles.founderBio} data-reveal>
              Renowned scholar of Advaita Vedanta and founder of <strong>Vedanta Mission (1992)</strong>, dedicated to unfolding the traditional teachings of the Bhagavad Gita, Upanishads, and classical Vedantic texts through authentic Guru-shishya parampara in India and abroad.
            </p>

            <div className={styles.timeline} data-stagger>
              <div className={styles.timelineItem}>
                <span>1987</span>
                <strong>Sanyas Deeksha</strong>
              </div>
              <div className={styles.timelineItem}>
                <span>1992</span>
                <strong>Vedanta Mission</strong>
              </div>
              <div className={styles.timelineItem}>
                <span>1995</span>
                <strong>Indore Gurukula</strong>
              </div>
            </div>

            <div className={styles.actions} data-reveal>
              <Magnetic>
                <Link href="/acharyas/swami-atmananda-saraswati" className={styles.btnLight}>
                  Meet Poojya Guruji <span aria-hidden="true">→</span>
                </Link>
              </Magnetic>
              <Link href="/acharyas" className={styles.textLinkLight}>
                Explore All Acharyas →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================
          02 — ESSENTIAL TEACHINGS OF ADVAITA VEDANTA
          ================================================================== */}
      <section id="essential-teachings" className={styles.teachingsSliderSection}>
        <div className={styles.sliderContainer}>
          <header className={styles.sectionHeadCenter}>
            <span className={styles.eyebrow} data-reveal>Living Wisdom · Visual Exposition</span>
            <h2 className={styles.h2} data-reveal>
              Essential Teachings <em>of Advaita Vedanta</em>
            </h2>
            <p className={styles.lead} data-reveal>
              A visual contemplation on the unbroken Guru Parampara, Upanishadic Mahavakyas, and the eternal vision of Non-duality.
            </p>
          </header>

          <div data-reveal>
            <VedantaTeachingsSlider />
          </div>
        </div>
      </section>

      {/* ==================================================================
          03 — THE VISION OF ADVAITA VEDANTA (dark, scroll-reveal text preserved)
          ================================================================== */}
      <section id="vision" className={styles.lineage}>
        <div className="container">
          <div className={styles.lineageHead}>
            <span className={styles.eyebrowLight} data-reveal>Unbroken Guru-Shishya Parampara</span>
            <h2 className={styles.h2Light} data-reveal>The Vision of Advaita Vedanta</h2>
          </div>

          <blockquote className={styles.quote} data-words>
            <Words text="“Advaita Vedanta is not a speculative philosophy or belief system, but a direct means of knowledge (Pramana) that resolves the fundamental human yearning for freedom. Through systematic inquiry into the Upanishads, the seeker discovers the non-dual Self: pure Consciousness, limitless and untouched by sorrow.”" />
          </blockquote>

          <ol className={styles.pillars} data-stagger>
            <li className={styles.pillar}>
              <span className={styles.pillarNumeral}>I</span>
              <h3>Shastra Pramana</h3>
              <p>
                The Upanishads, Bhagavad Gita, and Brahma Sutras (Prasthanatraya) serving as the authoritative means of knowledge (Pramana) for resolving the notion of individuality.
              </p>
            </li>
            <li className={styles.pillar}>
              <span className={styles.pillarNumeral}>II</span>
              <h3>Guru-Shishya Lineage</h3>
              <p>
                The unbroken oral transmission of the methodology of Self-inquiry handed down from Sri Adi Shankaracharya and traditional preceptors through direct teaching.
              </p>
            </li>
            <li className={styles.pillar}>
              <span className={styles.pillarNumeral}>III</span>
              <h3>Adhyaropa-Apavada</h3>
              <p>
                The classical pedagogy of deliberate superimposition followed by systematic negation, guiding the inquirer beyond all mental constructs to direct recognition of the non-dual Self.
              </p>
            </li>
          </ol>

          <p className={styles.bridge} data-reveal>
            In this unbroken stream of wisdom, meet the Acharya whose dedicated life and sadhana manifested Vedanta Mission.
          </p>
        </div>
      </section>

      {/* ==================================================================
          04 — SYSTEMATIC SCRIPTURAL STUDY
          ================================================================== */}
      <section id="scriptural-study" className={styles.teachings}>
        <div className="container">
          <header className={styles.sectionHead}>
            <span className={styles.eyebrow} data-reveal>Repository of Scriptural Wisdom</span>
            <h2 className={styles.h2} data-reveal>Systematic Scriptural Study</h2>
            <p className={styles.lead} data-reveal>
              Poojya Guruji&apos;s four decades of sadhana culminate in the systematic, verse-by-verse unfolding of the Prasthanatraya. Explore the verified discourses cataloged within our teachings archive.
            </p>
          </header>

          <div className={styles.shastraGrid} data-stagger>
            <TiltCard className={styles.shastraCard}>
              <span className={styles.cardNum}>I</span>
              <h3>Bhagavad Gita</h3>
              <p>
                Expositions on Karma Yoga, Bhakti Yoga, and Jnana Yoga, clarifying the integration of selfless action and devotion in daily life.
              </p>
              <Link href="/teachings?category=bhagavad-gita" className={styles.cardLink}>
                Explore Gita Pravachans <span aria-hidden="true">→</span>
              </Link>
            </TiltCard>

            <TiltCard className={styles.shastraCard}>
              <span className={styles.cardNum}>II</span>
              <h3>Principal Upanishads</h3>
              <p>
                Deep audio inquiries into Mandukya, Taittiriya, and Katha Upanishads, revealing the non-dual Self beyond waking, dream, and deep sleep.
              </p>
              <Link href="/teachings?category=upanishads" className={styles.cardLink}>
                Explore Upanishad Series <span aria-hidden="true">→</span>
              </Link>
            </TiltCard>

            <TiltCard className={styles.shastraCard}>
              <span className={styles.cardNum}>III</span>
              <h3>Prakarana Granths</h3>
              <p>
                Foundational introductory treatises including Vivekachudamani, Atma Bodha, and Drig Drushya Viveka for systematic Self-inquiry.
              </p>
              <Link href="/teachings?category=prakarana-granth" className={styles.cardLink}>
                Access Prakarana Lectures <span aria-hidden="true">→</span>
              </Link>
            </TiltCard>
          </div>

          <div className={styles.audioHead} data-reveal>
            <h3>Recent Discourses</h3>
            <Link href="/teachings" className={styles.textLink}>
              View All Discourses &amp; Playlists →
            </Link>
          </div>

          <div className={styles.cardGrid3} data-stagger>
            {featuredTeachings.map((teaching) => (
              <TeachingCard key={teaching.id} teaching={teaching} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          05 — VEDANTA ASHRAM & MISSION (Original Dark Architectural Diptych)
          ================================================================== */}
      <section id="ashram-mission" className={styles.hero} data-hero>
        <div className={styles.heroContainer}>
          {/* Column 1: Left Content Panel */}
          <div className={styles.heroContentColumn}>
            <h2 className={styles.heroTitle}>
              <span className={styles.lineMask} data-hero-line>
                <span>Vedanta</span>
              </span>
              <span className={styles.lineMask} data-hero-line>
                <span>Ashram &amp;</span>
              </span>
              <span className={styles.lineMask} data-hero-line>
                <span>Mission</span>
              </span>
            </h2>

            <p className={styles.heroSanskrit} data-hero-fade>
              सत्यं ज्ञानमनन्तं ब्रह्म
            </p>

            <p className={styles.heroDescription} data-hero-fade>
              A residential Gurukula and a spiritual educational mission dedicated to the systematic study and sharing of Advaita Vedanta under the guidance of Poojya Swami Atmananda Saraswati.
            </p>

            <div className={`${styles.heroCtas} ${styles.heroCtasDesktop}`} data-hero-fade>
              <Magnetic>
                <Link href="/ashram" className={styles.btnPrimary} data-cursor-text="Visit">
                  Explore the Ashram
                  <span aria-hidden="true">→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/about" className={styles.btnGhost}>
                  Discover the Mission
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Diptych Frame Group (Middle & Right Columns on Desktop, Stacked on Mobile) */}
          <div className={styles.heroDiptych}>
            <div className={styles.diptychFrameArch}>
              <img
                data-hero-img
                src={getAssetPath('/images/vmission/hero/ashram-building-portrait.jpg')}
                alt="Vedanta Ashram Indore with sacred white Shiva dome, golden Shiva emblem, saffron flag, and Hindi signage"
                className={styles.imgArch}
                loading="lazy"
              />
            </div>

            <div className={styles.diptychFrameCommunity}>
              <img
                data-hero-img
                src={getAssetPath('/images/vmission/hero/ashram-community.png')}
                alt="Poojya Swami Atmananda Saraswati with Ashram monastics and disciples"
                className={styles.imgCommunity}
                loading="lazy"
              />
            </div>
          </div>

          {/* Mobile CTAs */}
          <div className={`${styles.heroCtas} ${styles.heroCtasMobile}`} data-hero-fade>
            <Magnetic>
              <Link href="/ashram" className={styles.btnPrimary} data-cursor-text="Visit">
                Explore the Ashram
                <span aria-hidden="true">→</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/about" className={styles.btnGhost}>
                Discover the Mission
              </Link>
            </Magnetic>
          </div>
        </div>

        <div className={styles.marquee} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...MARQUEE, ...MARQUEE].map((item, i) => (
              <span key={`${item}-${i}`}>
                {item}
                <i>◆</i>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          06 — PUBLICATIONS — MONTHLY EZINES ETC.
          ================================================================== */}
      <section id="publications" className={styles.publications}>
        <div className="container">
          <header className={styles.sectionHeadCenter}>
            <span className={styles.eyebrow} data-reveal>Free Digital Literature</span>
            <h2 className={styles.h2} data-reveal>
              Monthly Ezines <em>&amp; Vedantic Treatises</em>
            </h2>
            <p className={styles.lead} data-reveal>
              Spreading the traditional teachings of the Upanishads through monthly digital magazines distributed freely to seekers globally for over 25 years.
            </p>
          </header>

          <div className={styles.covers} data-stagger>
            {latestSandesh && (() => {
              const coverSrc = resolvePublicationCover(latestSandesh.id, latestSandesh.type, latestSandesh.coverImage);
              return (
                <TiltCard className={styles.pubCard}>
                  <div className={styles.coverContainer}>
                    <span className={styles.coverBadge}>English · Continuous since 2000</span>
                    <div className={styles.coverFrame}>
                      {coverSrc ? (
                        <img
                          src={coverSrc}
                          alt={`Official cover of ${latestSandesh.title}`}
                          className={styles.coverImg}
                          loading="lazy"
                        />
                      ) : (
                        <div className={`${styles.cover} ${styles.coverInk}`}>
                          <div className={styles.coverBody}>
                            <div className={styles.coverEmblem}>ॐ</div>
                            <h4>VEDANTA SANDESH</h4>
                            <p>A Monthly Journal of Advaita Vedanta</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={styles.pubDetails}>
                    <h3>Vedanta Sandesh</h3>
                    <p className={styles.pubIssueTitle}>
                      {latestSandesh.title} · {latestSandesh.month} {latestSandesh.year}
                    </p>
                    <p>
                      {latestSandesh.description ||
                        'Published continuously every month for over a quarter century. Features verse-by-verse Gita commentaries, Upanishadic reflections, and articles by Swami Atmananda Saraswati.'}
                    </p>
                    <div className={styles.pubMeta}>
                      <span>300+ Issues Archived</span>
                      <span>Free Global PDF Access</span>
                      <span>{latestSandesh.month} {latestSandesh.year} Edition</span>
                    </div>
                    <div className={styles.pubActions}>
                      <a
                        href={latestSandesh.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.pubActionPrimary}
                        aria-label={`Download ${latestSandesh.title} PDF issue`}
                      >
                        Download PDF (Free) ↗
                      </a>
                      {latestSandesh.readOnlineUrl && (
                        <a
                          href={latestSandesh.readOnlineUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.pubActionGhost}
                          aria-label={`Read ${latestSandesh.title} online flipbook`}
                        >
                          Read Flipbook ↗
                        </a>
                      )}
                    </div>
                    <Link href="/publications?type=Vedanta+Sandesh" className={styles.pubArchiveLink}>
                      Browse Sandesh Archives (175 Issues) →
                    </Link>
                  </div>
                </TiltCard>
              );
            })()}

            {latestPiyush && (() => {
              const coverSrc = resolvePublicationCover(latestPiyush.id, latestPiyush.type, latestPiyush.coverImage);
              return (
                <TiltCard className={styles.pubCard}>
                  <div className={styles.coverContainer}>
                    <span className={styles.coverBadge}>Hindi · Monthly Edition</span>
                    <div className={styles.coverFrame}>
                      {coverSrc ? (
                        <img
                          src={coverSrc}
                          alt={`Official cover of ${latestPiyush.title}`}
                          className={styles.coverImg}
                          loading="lazy"
                        />
                      ) : (
                        <div className={`${styles.cover} ${styles.coverPaper}`}>
                          <div className={styles.coverBody}>
                            <div className={styles.coverEmblemDark}>वेदान्त</div>
                            <h4>VEDANTA PIYUSH</h4>
                            <p>Spiritual Reflections in Hindi</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={styles.pubDetails}>
                    <h3>Vedanta Piyush</h3>
                    <p className={styles.pubIssueTitle}>
                      {latestPiyush.title} · {latestPiyush.month} {latestPiyush.year}
                    </p>
                    <p>
                      {latestPiyush.description ||
                        'A dedicated Hindi monthly publication offering lucid elucidations of Sanskrit verses, traditional Stotrams, and practical sadhana guidance for seekers.'}
                    </p>
                    <div className={styles.pubMeta}>
                      <span>150+ Issues Archived</span>
                      <span>Free Distribution</span>
                      <span>{latestPiyush.month} {latestPiyush.year} Edition</span>
                    </div>
                    <div className={styles.pubActions}>
                      <a
                        href={latestPiyush.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.pubActionPrimary}
                        aria-label={`Download ${latestPiyush.title} PDF issue`}
                      >
                        Download PDF (Free) ↗
                      </a>
                      {latestPiyush.readOnlineUrl && (
                        <a
                          href={latestPiyush.readOnlineUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.pubActionGhost}
                          aria-label={`Read ${latestPiyush.title} online flipbook`}
                        >
                          Read Flipbook ↗
                        </a>
                      )}
                    </div>
                    <Link href="/publications?type=Vedanta+Piyush" className={styles.pubArchiveLink}>
                      Browse Piyush Archives (157 Issues) →
                    </Link>
                  </div>
                </TiltCard>
              );
            })()}
          </div>
        </div>
      </section>

      {/* ==================================================================
          07 — NEWS — RETREATS & DISCOURSES
          ================================================================== */}
      <section id="news-retreats" className={styles.events}>
        <div className="container">
          <header className={styles.sectionHeadCenter}>
            <span className={styles.eyebrow} data-reveal>Satsang &amp; Camps</span>
            <h2 className={styles.h2} data-reveal>
              Residential Retreats <em>&amp; Gyan Yagna</em>
            </h2>
            <p className={styles.lead} data-reveal>
              Participate in intensive scripture study camps, Gyan Yagna, and annual festival celebrations at Vedanta Ashram, Indore.
            </p>
          </header>

          <div className={styles.cardGrid2} data-stagger>
            {upcomingEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>

          <div className={styles.centerLink} data-reveal>
            <Link href="/events" className={styles.textLink}>
              View Complete Events Calendar →
            </Link>
          </div>
        </div>
      </section>

      {/* ==================================================================
          08 — SUPPORT SECTION
          ================================================================== */}
      <section id="support" className={styles.seva}>
        <div className="container">
          <div className={styles.sevaInner}>
            <p className={styles.sevaKicker} data-reveal>SEVA &amp; SUPPORT</p>
            <h2 className={styles.sevaTitle} data-reveal>
              Support the Gurukula <em>&amp; Mission</em>
            </h2>
            <div className={styles.sevaGrid}>
              <p className={styles.sevaText} data-reveal>
                Vedanta Mission is sustained by the voluntary offerings of devotees and seekers. Your seva directly supports full-time Vedanta Brahmacharis, daily Annadanam, the free global distribution of spiritual literature, and the maintenance of the Shiv Mandir.
              </p>
              <div className={styles.sevaActions} data-reveal>
                <Magnetic>
                  <Link href="/donate" className={styles.btnLight}>
                    Support the Ashram <span aria-hidden="true">→</span>
                  </Link>
                </Magnetic>
                <Link href="/ashram" className={styles.btnGhostLight}>
                  Plan Ashram Visit
                </Link>
              </div>
            </div>
            <p className={styles.sevaTrust} data-reveal>
              Administered through registered <strong>Vedanta Parmarthic Sewa Trust, Indore</strong> · Eligible for 80-G Income Tax Exemption
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================
          09 — STAY CONNECTED & COMMUNITY
          ================================================================== */}
      <StayConnected />
    </div>
  );
}
