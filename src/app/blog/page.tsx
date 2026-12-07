'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { blogPosts, BLOG_CATEGORIES, type BlogCategory, type VMBlogPost } from '@/data/blog';
import { getAssetPath } from '@/utils/assetPath';
import styles from './page.module.css';

type LangFilter = 'All' | 'English' | 'Hindi / Bilingual';

function formatBlogDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const d = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function matchesLang(post: VMBlogPost, lang: LangFilter): boolean {
  if (lang === 'All') return true;
  if (lang === 'English') return post.language === 'English';
  return post.language !== 'English';
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [selectedLang, setSelectedLang] = useState<LangFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      if (selectedCategory !== 'All' && post.category !== selectedCategory) return false;
      if (!matchesLang(post, selectedLang)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, selectedLang, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: blogPosts.length };
    for (const p of blogPosts) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const isDefaultView =
    selectedCategory === 'All' && selectedLang === 'All' && searchQuery.trim() === '';
  const leadPost = isDefaultView && filteredPosts.length > 0 ? filteredPosts[0] : null;
  const archivePosts = leadPost ? filteredPosts.slice(1) : filteredPosts;

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedLang('All');
    setSearchQuery('');
  };

  return (
    <div className={styles.page}>
      {/* Blog Page Header */}
      <section className={styles.hero} aria-label="Blog Archive Header">
        <div className="container">
          <div className={styles.masthead}>
            <h1 className={styles.title}>
              Vedanta <em>Blogs</em>
            </h1>
            <p className={styles.lead}>
              News, events, spiritual talks and updates from Vedanta Ashram.
            </p>
          </div>
        </div>
      </section>

      {/* Unified Filter & Search Ledger */}
      <section className={styles.controlsSection} aria-label="Filter Blog Archive">
        <div className="container">
          <div className={styles.controlsPanel}>
            <div className={styles.controlsTop}>
              <div className={styles.categoryRow} role="group" aria-label="Filter by category">
                {BLOG_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`${styles.filterTab} ${active ? styles.filterTabActive : ''}`}
                      aria-pressed={active}
                    >
                      <span>{cat}</span>
                      <span className={styles.tabCount}>{categoryCounts[cat] || 0}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.controlsBottom}>
              <div className={styles.langRow}>
                <span className={styles.controlLabel}>Language:</span>
                <div className={styles.langGroup} role="group" aria-label="Filter by language">
                  {(['All', 'English', 'Hindi / Bilingual'] as LangFilter[]).map((lang) => {
                    const active = selectedLang === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setSelectedLang(lang)}
                        className={`${styles.langBtn} ${active ? styles.langBtnActive : ''}`}
                        aria-pressed={active}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.searchAndCount}>
                <p className={styles.resultMeta} aria-live="polite">
                  Showing <strong>{filteredPosts.length}</strong> of {blogPosts.length}
                </p>
                <div className={styles.searchWrap}>
                  <label htmlFor="blog-search-input" className={styles.srOnly}>
                    Search blog archive
                  </label>
                  <input
                    id="blog-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search titles, topics, tags..."
                    className={styles.searchInput}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Chronicle Spotlight */}
      {leadPost && (
        <section className={styles.leadSection} aria-label="Featured Latest Chronicle">
          <div className="container">
            <article className={styles.leadCard}>
              <Link href={leadPost.canonicalRoute} className={styles.leadMediaLink}>
                <div className={styles.leadMediaFrame}>
                  {leadPost.image ? (
                    <img
                      src={getAssetPath(leadPost.image)}
                      alt={leadPost.title}
                      className={styles.cardImg}
                      loading="eager"
                      width={960}
                      height={600}
                    />
                  ) : (
                    <div className={styles.mediaFallback} aria-hidden="true">
                      <span className={styles.fallbackOm}>ॐ</span>
                      <span className={styles.fallbackLabel}>{leadPost.category}</span>
                    </div>
                  )}
                </div>
              </Link>

              <div className={styles.leadBody}>
                <div className={styles.leadMeta}>
                  <span className={styles.leadKicker}>Latest Dispatch</span>
                  <span className={styles.metaDot} aria-hidden="true">·</span>
                  <span className={styles.categoryTag}>{leadPost.category}</span>
                  <span className={styles.metaDot} aria-hidden="true">·</span>
                  <time dateTime={leadPost.publishedDate} className={styles.dateText}>
                    {formatBlogDate(leadPost.publishedDate)}
                  </time>
                </div>

                <h2 className={styles.leadTitle}>
                  <Link href={leadPost.canonicalRoute} className={styles.cardTitleLink}>
                    {leadPost.title}
                  </Link>
                </h2>

                {leadPost.excerpt && (
                  <p className={styles.leadExcerpt}>{leadPost.excerpt}</p>
                )}

                <div className={styles.leadFooter}>
                  <span className={styles.langBadge}>{leadPost.language}</span>
                  <Link href={leadPost.canonicalRoute} className={styles.leadAction}>
                    {leadPost.destinationType === 'teaching' ? 'Read Discourse' : 'Open Chronicle'}{' '}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Editorial Archive Grid */}
      <section className={styles.gridSection} aria-label="Blog Archive Entries">
        <div className="container">
          {filteredPosts.length === 0 ? (
            <div className={styles.emptyState}>
              <h2>No matching chronicles found</h2>
              <p>
                No archived entries match your current category, language, or search filter.
              </p>
              <button type="button" onClick={resetFilters} className={styles.resetBtn}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {archivePosts.map((post, idx) => {
                const isTeaching = post.destinationType === 'teaching';
                const isEditorialFeature =
                  isDefaultView && post.image && idx > 0 && idx % 7 === 0;
                return (
                  <article
                    key={post.id}
                    className={`${styles.card} ${isEditorialFeature ? styles.cardFeature : ''}`}
                  >
                    <Link href={post.canonicalRoute} className={styles.cardMediaLink}>
                      <div className={styles.mediaFrame}>
                        {post.image ? (
                          <img
                            src={getAssetPath(post.image)}
                            alt={post.title}
                            className={styles.cardImg}
                            loading="lazy"
                            width={640}
                            height={400}
                          />
                        ) : (
                          <div className={styles.mediaFallback} aria-hidden="true">
                            <span className={styles.fallbackOm}>ॐ</span>
                            <span className={styles.fallbackLabel}>{post.category}</span>
                          </div>
                        )}
                      </div>
                    </Link>

                    <div className={styles.cardBody}>
                      <div className={styles.cardMeta}>
                        <span className={styles.categoryTag}>{post.category}</span>
                        <time dateTime={post.publishedDate} className={styles.dateText}>
                          {formatBlogDate(post.publishedDate)}
                        </time>
                      </div>

                      <h2 className={styles.cardTitle}>
                        <Link href={post.canonicalRoute} className={styles.cardTitleLink}>
                          {post.title}
                        </Link>
                      </h2>

                      {post.excerpt && (
                        <p className={styles.cardExcerpt}>{post.excerpt}</p>
                      )}

                      <div className={styles.cardFooter}>
                        <span className={styles.langBadge}>{post.language}</span>
                        <Link href={post.canonicalRoute} className={styles.readMoreLink}>
                          {isTeaching ? 'Read Discourse' : 'View Chronicle'}{' '}
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
